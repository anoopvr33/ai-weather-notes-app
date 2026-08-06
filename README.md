# ai-weather-notes-app

docker ps                    # Running containers

docker images                # Images

docker compose up --build -d

docker compose up -d         # Start

docker compose down          # Stop

docker compose restart       # Restart

docker compose logs -f       # Live logs

docker exec -it backend sh   # Open backend shell

docker system prune          # Clean unused resources

//////////////////////////


docker run --name ai-note-server-container -p 5000:5000 --env-file .env ai-note-server

docker rm ai-note-server-container

///////////////////////////////////

docker compose -f docker-compose.dev.yml up --build

docker compose -f docker-compose.dev.yml up

docker compose -f docker-compose.dev.yml down