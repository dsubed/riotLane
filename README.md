# riotLane
riotLane is a project manager tool / kanban board.

## User management
At first startup you get a admin token publish in the console. This token is generated at startup and gives you access to set your admin password. (Save the token because it's your break the glass account)
If the server gets locked up you can always supply the --adminreset argument and you get a new temporary token.

### Admin user
The first user you create is an admin account named admin. Please set a secure password, we recommend you either use the automatically generated password and just the copy button and store the password secure and then click save. Now you are going to be logged out and needs to login with your new password to create your first user account

### New User 
Just click the new user button to create a new user, supply a mail_adress and a invite link is created for the user to supply a password for the account. For each user a uniqe uuid is generated and saved in a file named ./users/users.json. 
all users is stored as {
    "<e-mail>" : {
        "uuid": "<generated uuid>",
        "pwd": "<hashed(salt+password)>",
        "salt":"<generated salt>"
    }
}

## Usage

### Boards
At start you create a board with the add board button in the top menu
After a board is created the are listed in the dropdown at the top menu. 
When you choose the board from the dropdown, the board is show under the top menu

### Columns
To begin with there are four mandatory columns, these are Stories, ToDo, Doing and Done.
In the column name row you can add a new column with the plussign to the far left.

### Stories and tasks
When you click at the plussign in the stories columns you get a popup window where you can write a storyline. This creates a swimlane where you can add task in either column except Done. 
Task can only be placed in the Done column through drag and drop







## Running the app

```bash
# Make sure Deno is installed
# (check with `deno --version`)

# Start the server – network and file permissions are required
# The server listens on http://localhost:8000

# Option 1 – run directly
# (network + read/write permissions for the data directory)

# Install Deno first if you haven't already
# (Ubuntu: `curl -fsSL https://deno.land/install.sh | sh`)

# Run the server

# 1. Direct run
# deno run --allow-net --allow-read=./data --allow-write=./data ./server.ts

# 2. Using the task system in deno.json
# deno task start
```

The `deno.json` script below uses the same flags and is a convenient way to
launch the app.

## API

The server exposes a tiny REST API that lets you list, create and fetch boards.

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET`  | `/boards` | List all boards (returns `id` and `name`). |
| `POST` | `/boards` | Create a new board. Body: `{ "name": "My Board" }`. |
| `GET`  | `/boards/:id` | Retrieve a board by its UUID. |

All board data is stored under `./data/<uuid>/` as a JSON file.  The
`./data/` directory is created automatically when the server starts.

## Project layout

```
├── data/          # Board data folders (auto‑created)
├── deno.json      # Deno configuration & scripts
├── server.ts      # Oak server implementation
└── README.md      # Documentation (you are reading this)
```

Feel free to extend the API – the code is intentionally simple.

---

## License
MIT
