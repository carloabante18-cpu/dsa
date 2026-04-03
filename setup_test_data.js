// Test script to add sample orders and verify My Order functionality
console.log('Testing My Order functionality...');

// Create test user
const testUser = {
    username: 'juan_user',
    email: 'juan@example.com',
    full_name: 'Juan Dela Cruz',
    user_type: 'user',
    loginTime: new Date().toISOString()
};

// Create sample orders
const sampleOrders = [
    {
        id: 1001,
        items: [
            {
                productId: 1,
                name: 'Arduino Uno R3',
                price: 1299.99,
                quantity: 2,
                image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=80&h=80&fit=crop'
            }
        ],
        totalAmount: 2649.98,
        orderDate: new Date(Date.now() - 86400000).toISOString(),
        status: 'delivered',
        type: 'cart_purchase',
        deliveryInfo: {
            name: 'Juan Dela Cruz',
            email: 'juan@example.com',
            phone: '09123456789',
            street: '123 Main Street',
            barangay: 'Poblacion',
            city: 'San Jose',
            region: 'MIMAROPA',
            province: 'Occidental Mindoro',
            postalCode: '5100',
            fullAddress: '123 Main Street, MIMAROPA, Occidental Mindoro, San Jose, Poblacion, 5100'
        },
        paymentMethod: 'cod'
    },
    {
        id: 1002,
        items: [
            {
                productId: 2,
                name: 'Raspberry Pi 4',
                price: 2499.99,
                quantity: 1,
                image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=80&h=80&fit=crop'
            }
        ],
        totalAmount: 2849.99,
        orderDate: new Date().toISOString(),
        status: 'processing',
        type: 'cart_purchase',
        deliveryInfo: {
            name: 'Juan Dela Cruz',
            email: 'juan@example.com',
            phone: '09123456789',
            street: '456 Tech Avenue',
            barangay: 'Barangay Tech',
            city: 'Calapan',
            region: 'MIMAROPA',
            province: 'Oriental Mindoro',
            postalCode: '5200',
            fullAddress: '456 Tech Avenue, MIMAROPA, Oriental Mindoro, Calapan, Barangay Tech, 5200'
        },
        paymentMethod: 'gcash'
    }
];

// Save test data
localStorage.setItem('sulitbuild_user', JSON.stringify(testUser));
localStorage.setItem('sulitbuild_orders', JSON.stringify(sampleOrders));

console.log('Test data created successfully!');
console.log('User:', testUser);
console.log('Orders:', sampleOrders);
console.log('You can now navigate to the dashboard and click on "My Order" to see the orders.');
