# StyleHub E-Commerce Website

A complete e-commerce solution for t-shirts and trousers with modern web technologies, featuring a professional frontend, robust backend API, admin panel, and WhatsApp integration for seamless customer purchases.

## 🚀 Features

### Customer Features
- **Responsive Design**: Professional, mobile-friendly interface
- **Product Catalog**: Browse t-shirts and trousers with filtering options
- **Product Details**: View detailed product information with size and color selection
- **WhatsApp Integration**: Direct purchase through WhatsApp with pre-filled product details
- **Shopping Cart**: Add multiple items and manage cart contents
- **Additional Pages**: Shipping info, returns policy, size guide, FAQ

### Admin Features
- **Secure Authentication**: Admin login with JWT tokens
- **Dashboard**: Overview of products, orders, revenue, and statistics
- **Product Management**: Add, edit, delete, and manage product inventory
- **Order Management**: View and update order status with filtering options
- **Real-time Updates**: Dynamic data loading and management

## 🛠 Technology Stack

### Frontend
- **HTML5/CSS3**: Modern, semantic markup and styling
- **JavaScript (ES6+)**: Interactive functionality and API integration
- **Responsive Design**: Mobile-first approach with CSS Grid and Flexbox

### Backend
- **NestJS**: Progressive Node.js framework with TypeScript
- **Prisma ORM**: Type-safe database access and migrations
- **PostgreSQL**: Robust relational database
- **JWT Authentication**: Secure admin authentication
- **RESTful APIs**: Well-structured API endpoints

### Database Schema
- **Products**: Name, category, price, stock, size, color, images
- **Orders**: Customer details, order items, status tracking
- **Admin Users**: Secure authentication and authorization

## 📋 Prerequisites

Before running this project, make sure you have the following installed:

- **Node.js** (v16 or higher)
- **npm** (v7 or higher)
- **PostgreSQL** (v12 or higher)
- **Git** (for version control)

## 🔧 Installation & Setup

### 1. Clone the Repository
```bash
git clone <repository-url>
cd ecommerce-project
```

### 2. Database Setup

#### Install PostgreSQL (Ubuntu/Debian)
```bash
sudo apt update
sudo apt install postgresql postgresql-contrib
sudo systemctl start postgresql
sudo systemctl enable postgresql
```

#### Create Database and User
```bash
sudo -u postgres psql
```

In PostgreSQL shell:
```sql
CREATE USER postgres WITH PASSWORD 'usman123';
CREATE DATABASE ecommerce_db OWNER postgres;
GRANT ALL PRIVILEGES ON DATABASE ecommerce_db TO postgres;
\q
```

### 3. Backend Setup

Navigate to the backend directory:
```bash
cd backend
```

Install dependencies:
```bash
npm install
```

Configure environment variables:
```bash
cp .env.example .env
```

Update `.env` file with your database credentials:
```env
DATABASE_URL="postgresql://postgres:usman123@localhost:5432/ecommerce_db"
JWT_SECRET="your-super-secret-jwt-key-here"
```

Generate Prisma client and run migrations:
```bash
npx prisma generate
npx prisma migrate dev --name init
```

Start the backend server:
```bash
npm run start:dev
```

The backend will be running on `http://localhost:3000`

### 4. Frontend Setup

Open a new terminal and navigate to the frontend directory:
```bash
cd frontend
```

Start a simple HTTP server:
```bash
python3 -m http.server 8080
```

Or using Node.js:
```bash
npx http-server -p 8080
```

The frontend will be accessible at `http://localhost:8080`

## 🔐 Admin Access

### Default Admin Credentials
- **Email**: admin@gmail.com
- **Password**: admin

### Admin Panel Access
Navigate to: `http://localhost:8080/admin/login.html`

## 📱 WhatsApp Integration

The WhatsApp integration uses a placeholder phone number. To configure for production:

1. Update the phone number in `frontend/js/script.js`
2. Replace `1234567890` with your actual WhatsApp Business number
3. Ensure the number includes country code (e.g., `1234567890` for US)

## 🗂 Project Structure

```
ecommerce-project/
├── backend/                    # NestJS Backend
│   ├── src/
│   │   ├── auth/              # Authentication module
│   │   ├── products/          # Products management
│   │   ├── orders/            # Orders management
│   │   ├── prisma/            # Database service
│   │   └── main.ts            # Application entry point
│   ├── prisma/
│   │   ├── schema.prisma      # Database schema
│   │   └── migrations/        # Database migrations
│   ├── package.json
│   └── .env                   # Environment variables
├── frontend/                   # Frontend Application
│   ├── admin/                 # Admin panel
│   │   ├── login.html         # Admin login page
│   │   ├── dashboard.html     # Admin dashboard
│   │   ├── css/admin.css      # Admin styles
│   │   └── js/admin.js        # Admin functionality
│   ├── pages/                 # Additional pages
│   │   ├── shipping.html      # Shipping information
│   │   ├── returns.html       # Returns policy
│   │   ├── size-guide.html    # Size guide
│   │   └── faq.html           # FAQ page
│   ├── css/
│   │   └── style.css          # Main stylesheet
│   ├── js/
│   │   └── script.js          # Main JavaScript
│   └── index.html             # Homepage
└── README.md                  # This file
```

## 🔄 API Endpoints

### Products
- `GET /products` - Get all active products
- `GET /products/admin` - Get all products (admin only)
- `POST /products` - Create new product (admin only)
- `PATCH /products/:id` - Update product (admin only)
- `DELETE /products/:id` - Delete product (admin only)

### Orders
- `GET /orders` - Get all orders (admin only)
- `GET /orders/:id` - Get specific order (admin only)
- `POST /orders` - Create new order
- `PATCH /orders/:id` - Update order status (admin only)

### Authentication
- `POST /auth/login` - Admin login
- `GET /auth/profile` - Get admin profile (protected)

## 🎨 Customization

### Styling
- Main styles: `frontend/css/style.css`
- Admin styles: `frontend/admin/css/admin.css`
- Colors, fonts, and layouts can be easily customized

### Branding
- Update logo and brand name in HTML files
- Modify color scheme in CSS variables
- Replace placeholder images with actual product photos

### WhatsApp Configuration
- Update phone number in `frontend/js/script.js`
- Customize message templates for different products
- Add additional contact methods if needed

## 🚀 Deployment

### Backend Deployment
1. Set up PostgreSQL on your server
2. Configure environment variables for production
3. Build the application: `npm run build`
4. Start with PM2: `pm2 start dist/main.js`

### Frontend Deployment
1. Upload frontend files to web server
2. Configure web server (Apache/Nginx) to serve static files
3. Update API endpoints to point to production backend

### Database Migration
```bash
npx prisma migrate deploy
```

## 🔧 Troubleshooting

### Common Issues

1. **Database Connection Error**
   - Verify PostgreSQL is running
   - Check database credentials in `.env`
   - Ensure database exists

2. **CORS Issues**
   - Backend is configured to allow all origins
   - Check if frontend and backend URLs are correct

3. **Admin Login Not Working**
   - Verify JWT_SECRET is set in `.env`
   - Check if admin user exists in database

4. **WhatsApp Not Opening**
   - Verify phone number format
   - Check if WhatsApp is installed on device

## 📝 Development Notes

### Adding New Products
1. Use admin panel to add products through the interface
2. Or use API endpoints directly for bulk operations

### Database Schema Changes
1. Modify `prisma/schema.prisma`
2. Run `npx prisma migrate dev --name <migration-name>`
3. Update API endpoints accordingly

### Frontend Modifications
- All JavaScript is vanilla JS for maximum compatibility
- CSS uses modern features with fallbacks
- Mobile-first responsive design approach

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support and questions:
- Check the troubleshooting section above
- Review the API documentation
- Ensure all prerequisites are installed correctly

## 🎯 Future Enhancements

- Payment gateway integration
- Email notifications
- Advanced inventory management
- Customer accounts and order history
- Product reviews and ratings
- Multi-language support
- Advanced analytics dashboard

---

**Built with ❤️ using modern web technologies**

