const user = {
    id: 1,
    name: 'Алексей',
    age: 25,
    email: 'alex@example.com',
    role: 'student'
};

let profileContainer = document.getElementById('profile-container');

let profileCard = `
    <article class="profile-card">
        <h2>${user.name}</h2>
        <p>ID: ${user.id}</p>
        <p>Возраст: ${user.age}</p>
        <p>Email: ${user.email}</p>
        <p>Роль: ${user.role}</p>
    </article>
`;

profileContainer.innerHTML = profileCard;
