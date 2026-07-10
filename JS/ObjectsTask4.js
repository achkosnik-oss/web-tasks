const user = {
    id: 1,
    name: 'Алексей',
    age: 25,
    email: 'alex@example.com',
    role: 'student'
};

let resultBlock = document.getElementById('result');

const { name, email, role } = user;

// Старый способ для сравнения:
// let oldName = user.name;
// let oldEmail = user.email;
// let oldRole = user.role;

resultBlock.innerHTML = `
    <p>Имя: ${name}</p>
    <p>Email: ${email}</p>
    <p>Роль: ${role}</p>
`;
