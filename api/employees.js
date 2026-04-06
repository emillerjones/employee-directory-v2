import express from "express";
const router = express.Router()
import employees, { addEmployee } from "../db/employees";


router.get("/", (req, res) => {
  res.send(employees);
});

// Note: this middleware has to come first! Otherwise, Express will treat
// "random" as the argument to the `id` parameter of /employees/:id.
router.get("/random", (req, res) => {
  const randomIndex = Math.floor(Math.random() * employees.length);
  res.send(employees[randomIndex]);
});

router.get("/:id", (req, res) => {
  const { id } = req.params;

  // req.params are always strings, so we need to convert `id` into a number
  // before we can use it to find the employee
  const employee = employees.find((e) => e.id === +id);

  if (!employee) {
    return res.status(404).send("Employee not found");
  }

  res.send(employee);
});



//EMJ Additions
router.post('/', (request, response) => {
    if (request.body === undefined){
        response.status(400).send(`Request must have a body.`)
    }
    else if(!request.body.name){
        response.status(400).send(`New employee must have a name.`)
    }
    else{
        const newEmployee =addEmployee(request.body.name);    
        response.status(201).send(newEmployee);
    }
});



export default router;