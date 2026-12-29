const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = 3000;
const DATA_FILE = path.join(__dirname, "employees.json");

function readEmployees() {
    return JSON.parse(fs.readFileSync(DATA_FILE, "utf8"));
}

function saveEmployees(employees) {
    fs.writeFileSync(DATA_FILE, JSON.stringify(employees, null, 2));
}

function sendResponse(res, statusCode, data) {
    res.writeHead(statusCode, {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type"
    });

    res.end(JSON.stringify(data));
}

const server = http.createServer((req, res) => {

    if (req.method === "OPTIONS") {
        return sendResponse(res, 200, {});
    }

    const url = new URL(req.url, `http://${req.headers.host}`);

    // Serve frontend files
if (req.method === "GET" && url.pathname === "/") {
    res.writeHead(200, {
        "Content-Type": "text/html"
    });

    return res.end(
        fs.readFileSync(path.join(__dirname, "index.html"))
    );
}

if (req.method === "GET" && url.pathname === "/style.css") {
    res.writeHead(200, {
        "Content-Type": "text/css"
    });

    return res.end(
        fs.readFileSync(path.join(__dirname, "style.css"))
    );
}

if (req.method === "GET" && url.pathname === "/app.js") {
    res.writeHead(200, {
        "Content-Type": "application/javascript"
    });

    return res.end(
        fs.readFileSync(path.join(__dirname, "app.js"))
    );
}

if (!url.pathname.startsWith("/api/employees")) {
    return sendResponse(res, 404, {
        message: "Route not found"
    });
}

    try {
        const employees = readEmployees();

        // GET: List all employees
        if (req.method === "GET" && url.pathname === "/api/employees") {
            return sendResponse(res, 200, employees);
        }

        // Read request body for POST and PUT
        if (req.method === "POST" || req.method === "PUT") {
            let body = "";

            req.on("data", chunk => {
                body += chunk;
            });

            req.on("end", () => {
                try {
                    const data = JSON.parse(body);

                    if (!data.name || !data.email || !data.department || !data.position ||
                        data.salary === undefined || data.salary === null ||
                        data.salary === "" || !Number.isFinite(Number(data.salary)) ||
                        Number(data.salary) < 0) {
                        return sendResponse(res, 400, {
                            message: "Please provide valid employee details."
                        });
                    }

                    if (req.method === "POST") {
                        const newEmployee = {
                            id: employees.length
                                ? Math.max(...employees.map(e => e.id)) + 1
                                : 1,
                            name: String(data.name).trim(),
                            email: String(data.email).trim(),
                            department: String(data.department).trim(),
                            position: String(data.position).trim(),
                            salary: Number(data.salary)
                        };

                        employees.push(newEmployee);
                        saveEmployees(employees);

                        return sendResponse(res, 201, newEmployee);
                    }

                    const id = Number(url.pathname.split("/").pop());
                    const index = employees.findIndex(e => e.id === id);

                    if (index === -1) {
                        return sendResponse(res, 404, {
                            message: "Employee not found"
                        });
                    }

                    employees[index] = {
                        id,
                        name: String(data.name).trim(),
                        email: String(data.email).trim(),
                        department: String(data.department).trim(),
                        position: String(data.position).trim(),
                        salary: Number(data.salary)
                    };

                    saveEmployees(employees);
                    return sendResponse(res, 200, employees[index]);

                } catch {
                    return sendResponse(res, 400, {
                        message: "Invalid JSON data"
                    });
                }
            });

            return;
        }

        // DELETE: Remove employee
        if (req.method === "DELETE") {
            const id = Number(url.pathname.split("/").pop());
            const index = employees.findIndex(e => e.id === id);

            if (index === -1) {
                return sendResponse(res, 404, {
                    message: "Employee not found"
                });
            }

            const deleted = employees.splice(index, 1)[0];
            saveEmployees(employees);

            return sendResponse(res, 200, {
                message: "Employee deleted successfully",
                employee: deleted
            });
        }

        return sendResponse(res, 404, { message: "Route not found" });

    } catch (error) {
        console.error(error);
        return sendResponse(res, 500, { message: "Server error" });
    }
});

server.listen(PORT, () => {
    console.log(`Employee API running at http://localhost:${PORT}`);
});
