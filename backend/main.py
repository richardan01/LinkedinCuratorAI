import logging
from flask import Flask, request, jsonify
from flask_cors import CORS
from backend.root_agent import root_agent
from backend.agents.comment_agent import comment_agent

# Logger setup
logging.basicConfig(
    level=logging.INFO,
    format='[%(levelname)s] %(asctime)s - %(message)s'
)
logger = logging.getLogger(__name__)

app = Flask(__name__)
# TODO: Restrict CORS to specific domains in production
CORS(app, origins=["https://www.linkedin.com"])


def validate_post_data(data):
    """Validate required fields in post data"""
    if not data:
        return False, "No data provided"

    required_fields = ["text", "author"]
    missing = [field for field in required_fields if not data.get(field)]

    if missing:
        return False, f"Missing required fields: {', '.join(missing)}"

    return True, None


@app.route('/')
def health_check():
    return jsonify({"status": "healthy", "service": "LinkedIn Agent Backend"}), 200


@app.route('/save-post', methods=['POST'])
def save_post():
    try:
        post_data = request.get_json()

        if not post_data:
            return jsonify({"status": "error", "message": "Invalid JSON data"}), 400

        # Validate input
        is_valid, error_msg = validate_post_data(post_data)
        if not is_valid:
            logger.warning(f"Invalid post data: {error_msg}")
            return jsonify({"status": "error", "message": error_msg}), 400

        logger.info(f"Received post from {post_data.get('author')}")

        # Call root orchestrator agent to process post data
        result = root_agent.run(post_data)

        logger.info("Orchestration completed successfully")
        return jsonify({"status": "success", "result": result}), 200

    except ValueError as e:
        logger.error(f"Validation error in /save-post: {str(e)}")
        return jsonify({"status": "error", "message": str(e)}), 400
    except Exception as e:
        logger.exception("Unexpected error in /save-post")
        return jsonify({"status": "error", "message": "Internal server error"}), 500


@app.route('/generate-comments', methods=['POST'])
def generate_comments():
    try:
        post_data = request.get_json()

        if not post_data:
            return jsonify({"status": "error", "message": "Invalid JSON data"}), 400

        if not post_data.get("text"):
            return jsonify({"status": "error", "message": "Missing 'text' field"}), 400

        logger.info("Generating comments for post")

        # Run Comment Agent
        result = comment_agent.run(post_data)

        if result.get("status") == "error":
            logger.error(f"Comment generation failed: {result.get('error')}")
            return jsonify(result), 500

        logger.info("Comments generated successfully")
        return jsonify(result), 200

    except Exception as e:
        logger.exception("Unexpected error in /generate-comments")
        return jsonify({"status": "error", "message": "Internal server error"}), 500


if __name__ == '__main__':
    app.run(host='0.0.0.0', port=8080)
