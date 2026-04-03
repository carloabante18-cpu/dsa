// Setup users in localStorage for the login system
// Run this script once to initialize the users

const users = [
    {
        username: 'juan_user',
        email: 'juan@example.com',
        password: 'user123',
        full_name: 'Juan Dela Cruz',
        user_type: 'user'
    },
    {
        username: 'maria_admin',
        email: 'maria@example.com',
        password: 'admin123',
        full_name: 'Maria Santos',
        user_type: 'admin'
    },
    {
        username: 'test_user',
        email: 'test@example.com',
        password: 'test123',
        full_name: 'Test Account',
        user_type: 'user'
    }
];

// Save users to localStorage
localStorage.setItem('ecom_users', JSON.stringify(users));

console.log('Users setup complete!');
console.log('Test accounts:');
console.log('1. juan_user / user123');
console.log('2. maria_admin / admin123');
console.log('3. test_user / test123');

// Display current users
const savedUsers = JSON.parse(localStorage.getItem('ecom_users') || '[]');
console.log('Current users in localStorage:', savedUsers);
