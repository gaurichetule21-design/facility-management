
const employees = [];

let nextId = 1;

function getAll() {
  return employees;
}

function getById(id) {
  return employees.find((employee) => employee.id === Number(id));
}

function create(data) {
  const employee = {
    id: nextId++,
    ...data,
  };

  employees.push(employee);
  return employee;
}

function update(id, data) {
  const index = employees.findIndex(
    (employee) => employee.id === Number(id)
  );

  if (index === -1) return null;

  employees[index] = {
    ...employees[index],
    ...data,
    id: Number(id),
  };

  return employees[index];
}

function remove(id) {
  const index = employees.findIndex(
    (employee) => employee.id === Number(id)
  );

  if (index === -1) return false;

  employees.splice(index, 1);
  return true;
}

module.exports = {
  getAll,
  getById,
  create,
  update,
  remove,
};