//-------------------------------- Auth	POST	/api/auth/register

// Request

// {
//   "name": "Anoop",
//   "email": "anoop@gmail.com",
//   "password": "123456"
// }

// Response

// {
//   "message": "User registered successfully"
// }

//-------------------------------- Auth	POST	/api/auth/login

// Request

// {
//   "email": "anoop@gmail.com",
//   "password": "123456"
// }

// Response

// {
//   "token": "JWT_TOKEN",
//   "user": {
//     "id": 1,
//     "name": "Anoop",
//     "email": "anoop@gmail.com"
//   }
// }

//-------------------------------- Notes	GET	/api/notes

// [
//   {
//     "id": 1,
//     "title": "Meeting",
//     "content": "Discuss project",
//     "created_at": "2026-06-29"
//   }

//-------------------------------- Notes	GET	/api/notes/:id

// {
//   "id": 1,
//   "title": "Meeting",
//   "content": "Discuss React",
//   "created_at": "2026-06-29"
// }
//-------------------------------- Notes	POST	/api/notes

// Request

// {
//   "title": "Shopping",
//   "content": "Milk, Bread"
// }

// Response

// {
//   "id": 5,
//   "message": "Note created"
// }

//-------------------------------- Notes	PUT	/api/notes/:id

// Request

// {
//   "title": "Shopping List",
//   "content": "Milk, Bread, Eggs"
// }

// Response

// {
//   "message": "Note updated"
// }

//-------------------------------- Notes	DELETE	/api/notes/:id
// {
//   "message": "Note deleted"
// }
//-------------------------------- Weather	GET	/api/weather?city=Kochi

// Response

// {
//   "name": "Kochi",
//   "main": {
//     "temp": 29.5,
//     "humidity": 81
//   },
//   "weather": [
//     {
//       "main": "Clouds",
//       "description": "Broken Clouds"
//     }
//   ],
//   "wind": {
//     "speed": 3.4
//   }
// }

//-------------------------------- Weather	GET	/api/weather/forecast?city=Kochi

//--------------------------------  AI	POST	/api/ai/summarize

// Request

// {
//   "content": "Long paragraph..."
// }

// Response

// {
//   "result": "Short summary..."
// }
//-------------------------------- AI	POST	/api/ai/improve

// Request

// {
//   "content": "my english is bad."
// }

// Response

// {
//   "result": "My English needs improvement."
// }

//-------------------------------- AI	POST	/api/ai/title

// Request

// {
//   "content": "Today I studied Express and RTK Query."
// }

// Response

// {
//   "result": "Express & RTK Query Study Notes"
// }

//-------------------------------- AI	POST	/api/ai/weather-advice

// Request

// {
//   "temperature": 29,
//   "humidity": 80,
//   "condition": "Cloudy"
// }

// Response

// {
//   "result": "• Wear light cotton clothes.\n• Carry an umbrella.\n• Stay hydrated."
// }
