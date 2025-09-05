from src import application
from src import scheduler

if __name__ == "__main__":
    try:
        application.run(
            host=application.config["FLASK_HOST"],
            port=int(application.config["FLASK_RUN_PORT"]),
            debug=bool(application.config["FLASK_DEBUG"]),
        )
    except (KeyboardInterrupt, SystemExit) as error:
        application.logger.error(f"Error in Flask application: {error}")
        scheduler.shutdown()
