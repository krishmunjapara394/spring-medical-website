

const express = require('express')
const mongoose = require('mongoose')
const app = express()
const cors = require('cors')
const jwt = require('jsonwebtoken')
const bcrypt = require('bcrypt')

require('dotenv').config()
const port = process.env.PORT || 8080

// CORS configuration for development
const corsOptions = {
    origin: function (origin, callback) {
        // Allow requests with no origin (like mobile apps or curl requests)
        if (!origin) return callback(null, true);

        // Allow localhost for development
        if (origin.includes('localhost') || origin.includes('127.0.0.1')) {
            return callback(null, true);
        }

        return callback(new Error('Not allowed by CORS'));
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'Accept', 'Origin', 'X-Requested-With']
}

app.use(cors(corsOptions))
app.use(express.json())

// Handle preflight requests
app.options('*', cors(corsOptions))

// Health check endpoint
app.get('/health', (req, res) => {
    const mongoStatus = mongoose.connection.readyState
    const mongoStates = {
        0: 'disconnected',
        1: 'connected',
        2: 'connecting',
        3: 'disconnecting'
    }
    
    res.status(mongoStatus === 1 ? 200 : 503).json({
        status: mongoStatus === 1 ? 'healthy' : 'unhealthy',
        server: 'running',
        mongodb: {
            status: mongoStates[mongoStatus] || 'unknown',
            connected: mongoStatus === 1
        },
        timestamp: new Date().toISOString()
    })
})

const Navbar1 = require('./Database/Home Page/navbar1')
const Sec2 = require('./Database/Home Page/sec2')
const Sec3 = require('./Database/Home Page/sec3')
const Sec4_1 = require('./Database/Home Page/sec4_1')
const Sec4_2 = require('./Database/Home Page/sec4_2')
const Sec6 = require('./Database/Home Page/sec6')
const Sec7_1 = require('./Database/Home Page/sec7_1')
const Sec7_2 = require('./Database/Home Page/sec7_2')

const whySec2 = require('./Database/Why Spring/sec2')
const whySec5 = require('./Database/Why Spring/sec5')
const whySec7 = require('./Database/Why Spring/sec7')

const FamilyPhysician = require('./Database/Family Physicians/FamilyPhysician')

const FootOrthotics = require('./Database/Foot Orthotics/FootOrthotics')

const OurSections = require('./Database/Our Services/Sections')
const OurSec6 = require('./Database/Our Services/Sec6')
const ShockwaveSection = require('./Database/Shockwave/Section')
const ShockwaveTable = require('./Database/Shockwave/Table')
const holterSec1 = require('./Database/Holter Monitering/holterSec1')
const EleSec2 = require('./Database/Electrocardiogram/sec2')
const traditionalSec1 = require('./Database/Herbal Therapy/sec1')
const OurTeamApi = require('./Database/Our Team/ourTeamapi')
const Sidebar = require('./Database/Blog Post/sidebar')
const FirstMain = require('./Database/Blog Post/firstMain')
const Main = require('./Database/Blog Post/main')
const Dashboard1 = require('./Database/Admin Panal/Dashboard1')
const SidebarUL1 = require('./Database/Admin Panal/sidebarUL1')
const Navbar = require('./Database/Admin Panal/navbar')
const Admin = require('./Database/Admin Panal/Admin')
const Doctor = require('./Database/Admin Panal/Doctor')
const DashboardStats = require('./Database/Admin Panal/DashboardStats')
const AdminPatient = require('./Database/Admin Panal/AdminPatient')
const AdminStats = require('./Database/Admin Panal/AdminStats')
const User = require('./Database/User/User')
const Appointment = require('./Database/Appointment/Appointment')

app.use('/public', express.static('public'));

// MongoDB connection with better error handling
const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/project-website"

// Connect to MongoDB with error handling that doesn't crash the app
mongoose.connect(MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
    serverSelectionTimeoutMS: 5000, // Timeout after 5s instead of 30s
    socketTimeoutMS: 45000, // Close sockets after 45s of inactivity
}).catch((error) => {
    // Don't throw - let the error handlers deal with it
    console.error('MongoDB initial connection error:', error.message)
})

const db = mongoose.connection

// Handle connection errors
db.on('error', (error) => {
    console.error('MongoDB connection error:', error.message)
    console.error('⚠️  Please make sure MongoDB is running on your system')
    console.error('   You can start MongoDB by running: mongod')
    console.error('   Or install MongoDB as a service')
})

// Handle successful connection
db.once('open', () => {
    console.log('✅ Connected to MongoDB successfully')
    console.log(`   Database: ${db.name}`)
})

// Handle disconnection
db.on('disconnected', () => {
    console.warn('⚠️  MongoDB disconnected')
})

// Handle application termination
process.on('SIGINT', async () => {
    await mongoose.connection.close()
    console.log('MongoDB connection closed due to application termination')
    process.exit(0)
})

// Home Page

app.post('/navbar1', async (req, res) => {
    try {
        const { icon, i_title, description } = req.body
        const navbar1 = new Navbar1({
            icon,
            i_title,
            description
        })
        const savedNavbar1 = await navbar1.save()
        res.status(201).json({
            code: 201,
            message: 'Navbar1 created successfully',
            data: savedNavbar1
        })
    } catch (error) {
        res.status(500).json({
            code: 500,
            message: error.message ?? 'Somthing went wrong, Please try again',
        })
    }
})
app.get('/getdata/navbar1', async (req, res) => {
    try {
        const navbar1 = await Navbar1.find()
        res.status(200).json({
            code: 200,
            message: 'Navbar1 fetched successfully',
            data: navbar1
        })
    } catch (error) {
        res.status(500).json({
            code: 500,
            message: error.message ?? 'Somthing went wrong, Please try again',
        })
    }
})

app.post('/sec2', async (req, res) => {
    try {
        const { first } = req.body
        const sec2 = new Sec2({
            first
        })
        const savedSec2 = await sec2.save()
        res.status(201).json({
            code: 201,
            message: 'Sec2 created successfully',
            data: savedSec2
        })
    } catch (error) {
        res.status(500).json({
            code: 500,
            message: error.message ?? 'Somthing went wrong, Please try again',
        })
    }
})
app.get('/getdata/sec2', async (req, res) => {
    try {
        const sec2 = await Sec2.find()
        sec2?.map((data, index) => {
            data.first.Image = `${process.env.BASE_URL}${data.first.Image}`
            return data
        })
        res.status(200).json({
            code: 200,
            message: 'Sec2 fetched successfully',
            data: sec2
        })
    } catch (error) {
        res.status(500).json({
            code: 500,
            message: error.message ?? 'Somthing went wrong, Please try again',
        })
    }
})

app.post('/sec3', async (req, res) => {
    try {
        const { iamges, name } = req.body
        const sec3 = new Sec3({
            iamges,
            name
        })
        const savedSec3 = await sec3.save()
        res.status(201).json({
            code: 201,
            message: 'Sec3 created successfully',
            data: savedSec3
        })
    } catch (error) {
        res.status(500).json({
            code: 500,
            message: error.message ?? 'Somthing went wrong, Please try again',
        })
    }
})
app.get('/getdata/sec3', async (req, res) => {
    try {
        const sec3 = await Sec3.find()
        sec3?.map((data, index) => {
            data.iamges = `${process.env.BASE_URL}${data.iamges}`
            return data
        })
        res.status(200).json({
            code: 200,
            message: 'Sec3 fetched successfully',
            data: sec3
        })
    } catch (error) {
        res.status(500).json({
            code: 500,
            message: error.message ?? 'Somthing went wrong, Please try again',
        })
    }
})

app.post('/sec41', async (req, res) => {
    try {
        const { title, description, details } = req.body
        const sec4_1 = new Sec4_1({
            title,
            description,
            details
        })
        const savedSec4_1 = await sec4_1.save()
        res.status(201).json({
            code: 201,
            message: 'Sec4_1 created successfully',
            data: savedSec4_1
        })
    } catch (error) {
        res.status(500).json({
            code: 500,
            message: error.message ?? 'Somthing went wrong, Please try again',
        })
    }
})
app.get('/getdata/sec41', async (req, res) => {
    try {
        const sec4_1 = await Sec4_1.find()
        sec4_1?.map((data, index) => {
            data.details.img = `${process.env.BASE_URL}${data.details.img}`
            return data
        })
        res.status(200).json({
            code: 200,
            message: 'Sec4_1 fetched successfully',
            data: sec4_1
        })
    } catch (error) {
        res.status(500).json({
            code: 500,
            message: error.message ?? 'Somthing went wrong, Please try again',
        })
    }
})

app.post('/sec42', async (req, res) => {
    try {
        const { img, title, button } = req.body
        const sec4_2 = new Sec4_2({
            img,
            title,
            button
        })
        const savedSec4_2 = await sec4_2.save()
        res.status(201).json({
            code: 201,
            message: 'Sec4_2 created successfully',
            data: savedSec4_2
        })
    } catch (error) {
        res.status(500).json({
            code: 500,
            message: error.message ?? 'Somthing went wrong, Please try again',
        })
    }
})
app.get('/getdata/sec42', async (req, res) => {
    try {
        const sec4_2 = await Sec4_2.find()
        sec4_2?.map((data, index) => {
            data.img = `${process.env.BASE_URL}${data.img}`
            return data
        })
        res.status(200).json({
            code: 200,
            message: 'Sec4_2 fetched successfully',
            data: sec4_2
        })
    } catch (error) {
        res.status(500).json({
            code: 500,
            message: error.message ?? 'Somthing went wrong, Please try again',
        })
    }
})

app.post('/sec6', async (req, res) => {
    try {
        const { icon, title, description, button, img } = req.body
        const sec6 = new Sec6({
            icon,
            title,
            description,
            button,
            img
        })
        const savedSec6 = await sec6.save()
        res.status(201).json({
            code: 201,
            message: 'Sec6 created successfully',
            data: savedSec6
        })
    } catch (error) {
        res.status(500).json({
            code: 500,
            message: error.message ?? 'Somthing went wrong, Please try again',
        })
    }
})
app.get('/getdata/sec6', async (req, res) => {
    try {
        const sec6 = await Sec6.find()
        sec6?.map((data, index) => {
            data.icon = `${process.env.BASE_URL}${data.icon}`
            data.img = `${process.env.BASE_URL}${data.img}`
            return data
        })
        res.status(200).json({
            code: 200,
            message: 'Sec6 fetched successfully',
            data: sec6
        })
    } catch (error) {
        res.status(500).json({
            code: 500,
            message: error.message ?? 'Somthing went wrong, Please try again',
        })
    }
})

app.post('/sec71', async (req, res) => {
    try {
        const { title, icon } = req.body
        const sec7_1 = new Sec7_1({
            title,
            icon
        })
        const savedSec7_1 = await sec7_1.save()
        res.status(201).json({
            code: 201,
            message: 'Sec7_1 created successfully',
            data: savedSec7_1
        })
    } catch (error) {
        res.status(500).json({
            code: 500,
            message: error.message ?? 'Somthing went wrong, Please try again',
        })
    }
})
app.get('/getdata/sec71', async (req, res) => {
    try {
        const sec7_1 = await Sec7_1.find()
        res.status(200).json({
            code: 200,
            message: 'Sec7_1 fetched successfully',
            data: sec7_1
        })
    } catch (error) {
        res.status(500).json({
            code: 500,
            message: error.message ?? 'Somthing went wrong, Please try again',
        })
    }
})

app.post('/sec72', async (req, res) => {
    try {
        const { img, title, button } = req.body

        const sec7_2 = new Sec7_2({
            img,
            title,
            button
        })
        const savedSec7_2 = await sec7_2.save()
        res.status(201).json({
            code: 201,
            message: 'Sec7_2 created successfully',
            data: savedSec7_2
        })
    } catch (error) {
        res.status(500).json({
            code: 500,
            message: error.message ?? 'Somthing went wrong, Please try again',
        })
    }
})
app.get('/getdata/sec72', async (req, res) => {
    try {
        const sec7_2 = await Sec7_2.find()
        sec7_2?.map((data, index) => {
            data.img = `${process.env.BASE_URL}${data.img}`
            return data
        })
        res.status(200).json({
            code: 200,
            message: 'Sec7_2 fetched successfully',
            data: sec7_2
        })
    } catch (error) {
        res.status(500).json({
            code: 500,
            message: error.message ?? 'Somthing went wrong, Please try again',
        })
    }
})

// =========== Why Spring =============

app.post('/whyspring/sec2', async (req, res) => {
    try {
        const { first, secund } = req.body
        const sec2 = new whySec2({
            first,
            secund
        })
        const savedSec2 = await sec2.save()
        res.status(201).json({
            code: 201,
            message: 'Sec2 created successfully',
            data: savedSec2
        })
    } catch (error) {
        res.status(500).json({
            code: 500,
            message: error.message ?? 'Somthing went wrong, Please try again',
        })
    }
})
app.get('/getdata/whyspring/sec2', async (req, res) => {
    try {
        const sec2 = await whySec2.find()
        sec2?.map((data, index) => {
            data.first.image = `${process.env.BASE_URL}${data.first.image}`
            data.secund.image = `${process.env.BASE_URL}${data.secund.image}`
            return data
        })
        res.status(200).json({
            code: 200,
            message: 'Sec2 fetched successfully',
            data: sec2
        })
    } catch (error) {
        res.status(500).json({
            code: 500,
            message: error.message ?? 'Somthing went wrong, Please try again',
        })
    }
})

app.post('/whyspring/sec5', async (req, res) => {
    try {
        const { image, title } = req.body
        const sec5 = new whySec5({
            image,
            title
        })
        const savedSec5 = await sec5.save()
        res.status(201).json({
            code: 201,
            message: 'Sec5 created successfully',
            data: savedSec5
        })
    } catch (error) {
        res.status(500).json({
            code: 500,
            message: error.message ?? 'Somthing went wrong, Please try again',
        })
    }
})
app.get('/getdata/whyspring/sec5', async (req, res) => {
    try {
        const sec5 = await whySec5.find()
        sec5?.map((data, index) => {
            data.image = `${process.env.BASE_URL}${data.image}`
            return data
        })
        res.status(200).json({
            code: 200,
            message: 'Sec5 fetched successfully',
            data: sec5
        })
    } catch (error) {
        res.status(500).json({
            code: 500,
            message: error.message ?? 'Somthing went wrong, Please try again',
        })
    }
})

app.post('/whyspring/sec7', async (req, res) => {
    try {
        const { image, title, details, class1 } = req.body
        const sec7 = new whySec7({
            image,
            title,
            details,
            class1
        })
        const savedSec7 = await sec7.save()
        res.status(201).json({
            code: 201,
            message: 'Sec7 created successfully',
            data: savedSec7
        })
    } catch (error) {
        res.status(500).json({
            code: 500,
            message: error.message ?? 'Somthing went wrong, Please try again',
        })
    }
})
app.get('/getdata/whyspring/sec7', async (req, res) => {
    try {
        const sec7 = await whySec7.find()
        sec7?.map((data, index) => {
            data.image = `${process.env.BASE_URL}${data.image}`
            return data
        })
        res.status(200).json({
            code: 200,
            message: 'Sec7 fetched successfully',
            data: sec7
        })
    } catch (error) {
        res.status(500).json({
            code: 500,
            message: error.message ?? 'Somthing went wrong, Please try again',
        })
    }
})


// =========== Family Physicians =============

app.post('/familyphysician', async (req, res) => {
    try {
        const { image, heading, p1, p2, p3, p4, lm } = req.body
        const familyPhysician = new FamilyPhysician({
            image,
            heading,
            p1,
            p2,
            p3,
            p4,
            lm
        })
        const savedFamilyPhysician = await familyPhysician.save()
        res.status(201).json({
            code: 201,
            message: 'FamilyPhysician created successfully',
            data: savedFamilyPhysician
        })
    } catch (error) {
        res.status(500).json({
            code: 500,
            message: error.message ?? 'Somthing went wrong, Please try again',
        })
    }
})
app.get('/getdata/familyphysician', async (req, res) => {
    try {
        const familyPhysician = await FamilyPhysician.find()
        familyPhysician?.map((data, index) => {
            data.image = `${process.env.BASE_URL}${data.image}`
            return data
        })
        res.status(200).json({
            code: 200,
            message: 'FamilyPhysician fetched successfully',
            data: familyPhysician
        })
    } catch (error) {
        res.status(500).json({
            code: 500,
            message: error.message ?? 'Somthing went wrong, Please try again',
        })
    }
})


// ============ FootOrthotics =============

app.post('/footorthotics', async (req, res) => {
    try {
        const { image, heading, p1, p2, p3 } = req.body
        const footOrthotics = new FootOrthotics({
            image,
            heading,
            p1,
            p2,
            p3
        })
        const savedFootOrthotics = await footOrthotics.save()
        res.status(201).json({
            code: 201,
            message: 'FootOrthotics created successfully',
            data: savedFootOrthotics
        })
    } catch (error) {
        res.status(500).json({
            code: 500,
            message: error.message ?? 'Somthing went wrong, Please try again',
        })
    }
})
app.get('/getdata/footorthotics', async (req, res) => {
    try {
        const footOrthotics = await FootOrthotics.find()
        footOrthotics?.map((data, index) => {
            data.image = `${process.env.BASE_URL}${data.image}`
            return data
        })
        res.status(200).json({
            code: 200,
            message: 'FootOrthotics fetched successfully',
            data: footOrthotics
        })
    } catch (error) {
        res.status(500).json({
            code: 500,
            message: error.message ?? 'Somthing went wrong, Please try again',
        })
    }
})


// ============ Our Services =============

app.post('/ourservices/sections', async (req, res) => {
    try {
        const { image, heading, description, btn } = req.body
        const newSections = new OurSections({
            image,
            heading,
            description,
            btn
        })
        const savedSections = await newSections.save()
        res.status(201).json({
            code: 201,
            message: 'Our Sections created successfully',
            data: savedSections
        })
    } catch (error) {
        res.status(500).json({
            code: 500,
            message: error.message ?? "Somthing went wrong, Please try again"
        })
    }
})
app.get('/getdata/ourservices/sections', async (req, res) => {
    try {
        const sections = await OurSections.find()
        sections?.map((data, index) => {
            data.image = `${process.env.BASE_URL}${data.image}`
            return data
        })
        res.status(200).json({
            code: 200,
            message: 'Our Sections fetched successfully',
            data: sections
        })
    } catch (error) {
        res.status(500).json({
            code: 500,
            message: error.message ?? 'Somthing went wrong, Please try again',
        })
    }
})

app.post('/ourservices/sec6', async (req, res) => {
    try {
        const { image, title } = req.body
        const newSec6 = new OurSec6({
            image,
            title
        })
        const savedSec6 = await newSec6.save()
        res.status(201).json({
            code: 201,
            message: 'Our services created successfully',
            data: savedSec6
        })
    } catch (error) {
        res.status(500).json({
            code: 500,
            message: error.message ?? "Somthing went wrong, Please try again"
        })
    }
})
app.get('/getdata/ourservices/sec6', async (req, res) => {
    try {
        const sec6 = await OurSec6.find()
        sec6?.map((data, index) => {
            data.image = `${process.env.BASE_URL}${data.image}`
            return data
        })
        res.status(200).json({
            code: 200,
            message: 'Our Sec6 fetched successfully',
            data: sec6
        })
    } catch (error) {
        res.status(500).json({
            code: 500,
            message: error.message ?? 'Somthing went wrong, Please try again',
        })
    }
})


// =========== Shockwave =============

app.post('/shockwave/section', async (req, res) => {
    try {
        const { image, heading, p2, p3, p4 } = req.body
        const newSection = new ShockwaveSection({
            image,
            heading,
            p2,
            p3,
            p4
        })
        const savedSection = await newSection.save()
        res.status(201).json({
            code: 201,
            message: 'Shockwave created successfully',
            data: savedSection
        })
    } catch (error) {
        res.status(500).json({
            code: 500,
            message: error.message ?? "Somthing went wrong, Please try again"
        })
    }
})
app.get('/getdata/shockwave/section', async (req, res) => {
    try {
        const section = await ShockwaveSection.find()
        section?.map((data, index) => {
            data.image = `${process.env.BASE_URL}${data.image}`
            return data
        })
        res.status(200).json({
            code: 200,
            message: 'Shockwave Section fetched successfully',
            data: section
        })
    } catch (error) {
        res.status(500).json({
            code: 500,
            message: error.message ?? 'Somthing went wrong, Please try again',
        })
    }
})

app.post('/shockwave/table', async (req, res) => {
    try {
        const { li1, li2, li3, li4 } = req.body
        const newTable = new ShockwaveTable({
            li1,
            li2,
            li3,
            li4
        })
        const savedTable = await newTable.save()
        res.status(201).json({
            code: 201,
            message: 'Shockwave Table created successfully',
            data: savedTable
        })
    } catch (error) {
        res.status(500).json({
            code: 500,
            message: error.message ?? "Somthing went wrong, Please try again"
        })
    }
})
app.get('/getdata/shockwave/table', async (req, res) => {
    try {
        const table = await ShockwaveTable.find()
        res.status(200).json({
            code: 200,
            message: 'Shockwave Table fetched successfully',
            data: table
        })
    } catch (error) {
        res.status(500).json({
            code: 500,
            message: error.message ?? 'Somthing went wrong, Please try again',
        })
    }
})


// ============ Holter Monitering =============

app.post('/holter/sec1', async (req, res) => {
    try {
        const { image, title, details, description } = req.body
        const newSec1 = new holterSec1({
            image,
            title,
            details,
            description
        })
        const savedSec1 = await newSec1.save()
        res.status(201).json({
            code: 201,
            message: 'Holter created successfully',
            data: savedSec1
        })
    } catch (error) {
        res.status(500).json({
            code: 500,
            message: error.message ?? "Somthing went wrong, Please try again"
        })
    }
})
app.get('/getdata/holter/sec1', async (req, res) => {
    try {
        const sec1 = await holterSec1.find()
        sec1?.map((data, index) => {
            data.image = `${process.env.BASE_URL}${data.image}`
            return data
        })
        res.status(200).json({
            code: 200,
            message: 'Holter Sec1 fetched successfully',
            data: sec1
        })
    } catch (error) {
        res.status(500).json({
            code: 500,
            message: error.message ?? 'Somthing went wrong, Please try again',
        })
    }
})


// ============= Electrocardiogram =============

app.post('/electrocardiogram/sec2', async (req, res) => {
    try {
        const { image, title, details, description } = req.body
        const newSec2 = new EleSec2({
            image,
            title,
            details,
            description
        })
        const savedSec2 = await newSec2.save()
        res.status(201).json({
            code: 201,
            message: 'Electrocardiogram created successfully',
            data: savedSec2
        })
    } catch (error) {
        res.status(500).json({
            code: 500,
            message: error.message ?? "Somthing went wrong, Please try again"
        })
    }
})
app.get('/getdata/electrocardiogram/sec2', async (req, res) => {
    try {
        const sec2 = await EleSec2.find()
        sec2?.map((data, index) => {
            data.image = `${process.env.BASE_URL}${data.image}`
            return data
        })
        res.status(200).json({
            code: 200,
            message: 'Electrocardiogram Sec2 fetched successfully',
            data: sec2
        })
    } catch (error) {
        res.status(500).json({
            code: 500,
            message: error.message ?? 'Somthing went wrong, Please try again',
        })
    }
})


// ============ Herbal Therapy =============

app.post('/herbal-therapy/sec1', async (req, res) => {
    try {
        const { image, title, details, description } = req.body
        const newSec1 = new traditionalSec1({
            image,
            title,
            details,
            description
        })
        const savedSec1 = await newSec1.save()
        res.status(201).json({
            code: 201,
            message: 'Herbal Therapy created successfully',
            data: savedSec1
        })
    } catch (error) {
        res.status(500).json({
            code: 500,
            message: error.message ?? "Somthing went wrong, Please try again"
        })
    }
})
app.get('/getdata/herbal-therapy/sec1', async (req, res) => {
    try {
        const sec1 = await traditionalSec1.find()
        sec1?.map((data, index) => {
            data.image = `${process.env.BASE_URL}${data.image}`
            return data
        })
        res.status(200).json({
            code: 200,
            message: 'Herbal Therapy Sec1 fetched successfully',
            data: sec1
        })
    } catch (error) {
        res.status(500).json({
            code: 500,
            message: error.message ?? 'Somthing went wrong, Please try again',
        })
    }
})


// =========== Our Team =============

app.post('/our-team', async (req, res) => {
    try {
        const { image, heading, p1, p2, p3, p4, lm } = req.body
        const newOurTeam = new OurTeamApi({
            image,
            heading,
            p1,
            p2,
            p3,
            p4,
            lm
        })
        const savedOurTeam = await newOurTeam.save()
        res.status(201).json({
            code: 201,
            message: 'Our Team created successfully',
            data: savedOurTeam
        })
    } catch (error) {
        res.status(500).json({
            code: 500,
            message: error.message ?? "Somthing went wrong, Please try again"
        })
    }
})
app.get('/getdata/our-team', async (req, res) => {
    try {
        const ourTeam = await OurTeamApi.find()
        ourTeam?.map((data, index) => {
            data.image = `${process.env.BASE_URL}${data.image}`
            return data
        })
        res.status(200).json({
            code: 200,
            message: 'Our Team fetched successfully',
            data: ourTeam
        })
    } catch (error) {
        res.status(500).json({
            code: 500,
            message: error.message ?? 'Somthing went wrong, Please try again',
        })
    }
})


// =========== Blog Post =============

app.post('/blog-post/sidebar', async (req, res) => {
    try {
        const { img, title, des, icon } = req.body
        const newSidebar = new Sidebar({
            img,
            title,
            des,
            icon
        })
        const savedSidebar = await newSidebar.save()
        res.status(201).json({
            code: 201,
            message: 'Blog Post Sidebar created successfully',
            data: savedSidebar
        })
    } catch (error) {
        res.status(500).json({
            code: 500,
            message: error.message ?? "Somthing went wrong, Please try again"
        })
    }
})
app.get('/getdata/blog-post/sidebar', async (req, res) => {
    try {
        const sidebar = await Sidebar.find()
        sidebar?.map((data, index) => {
            data.img = `${process.env.BASE_URL}${data.img}`
            return data
        })
        res.status(200).json({
            code: 200,
            message: 'Blog Post Sidebar fetched successfully',
            data: sidebar
        })
    } catch (error) {
        res.status(500).json({
            code: 500,
            message: error.message ?? 'Somthing went wrong, Please try again',
        })
    }
})

app.post('/blog-post/firstmain', async (req, res) => {
    try {
        const { image, details, title, des, read } = req.body
        const newFirstMain = new FirstMain({
            image,
            details,
            title,
            des,
            read
        })
        const savedFirstMain = await newFirstMain.save()
        res.status(201).json({
            code: 201,
            message: 'Blog Post First Main created successfully',
            data: savedFirstMain
        })
    } catch (error) {
        res.status(500).json({
            code: 500,
            message: error.message ?? "Somthing went wrong, Please try again"
        })
    }
})
app.get('/getdata/blog-post/firstmain', async (req, res) => {
    try {
        const firstMain = await FirstMain.find()
        firstMain?.map((data, index) => {
            data.image = `${process.env.BASE_URL}${data.image}`
            return data
        })
        res.status(200).json({
            code: 200,
            message: 'Blog Post First Main fetched successfully',
            data: firstMain
        })
    } catch (error) {
        res.status(500).json({
            code: 500,
            message: error.message ?? 'Somthing went wrong, Please try again',
        })
    }
})

app.post('/blog-post/main', async (req, res) => {
    try {
        const { image, details, title, des, read } = req.body
        const newMain = new Main({
            image,
            details,
            title,
            des,
            read
        })
        const savedMain = await newMain.save()
        res.status(201).json({
            code: 201,
            message: 'Blog Post Main created successfully',
            data: savedMain
        })
    } catch (error) {
        res.status(500).json({
            code: 500,
            message: error.message ?? "Somthing went wrong, Please try again"
        })
    }
})
app.get('/getdata/blog-post/main', async (req, res) => {
    try {
        const main = await Main.find()
        main?.map((data, index) => {
            data.image = `${process.env.BASE_URL}${data.image}`
            return data
        })
        res.status(200).json({
            code: 200,
            message: 'Blog Post Main fetched successfully',
            data: main
        })
    } catch (error) {
        res.status(500).json({
            code: 500,
            message: error.message ?? 'Somthing went wrong, Please try again',
        })
    }
})


// ============= Admin Panal ==============


app.post('/admin/dashboard', async (req, res) => {
    try {
        const { blurPart, greenPart, orangePart } = req.body
        const newDashboard = new Dashboard1({
            blurPart,
            greenPart,
            orangePart
        })
        const savedDashboard = await newDashboard.save()
        res.status(201).json({
            code: 201,
            message: 'Dashboard created successfully',
            data: savedDashboard
        })
    } catch (error) {
        res.status(500).json({
            code: 500,
            message: error.message ?? "Somthing went wrong, Please try again"
        })
    }
})
app.get('/getdata/admin/dashboard', async (req, res) => {
    try {
        const dashboard = await Dashboard1.find()
        dashboard?.map((data, index) => {
            data.blurPart.Image = `${process.env.BASE_URL}${data.blurPart.Image}`
            data.greenPart.Image = `${process.env.BASE_URL}${data.greenPart.Image}`
            data.orangePart.Image = `${process.env.BASE_URL}${data.orangePart.Image}`
            return data
        })
        res.status(200).json({
            code: 200,
            message: 'Dashboard fetched successfully',
            data: dashboard
        })
    } catch (error) {
        res.status(500).json({
            code: 500,
            message: error.message ?? 'Somthing went wrong, Please try again',
        })
    }
})

app.post('/admin/sidebar', async (req, res) => {
    try {
        const { icon, name, link } = req.body
        const newSidebar = new SidebarUL1({
            icon,
            name,
            link
        })
        const savedSidebar = await newSidebar.save()
        res.status(201).json({
            code: 201,
            message: 'Sidebar created successfully',
            data: savedSidebar
        })
    } catch (error) {
        res.status(500).json({
            code: 500,
            message: error.message ?? "Somthing went wrong, Please try again"
        })
    }
})
app.get('/getdata/admin/sidebar', async (req, res) => {
    try {
        const sidebar = await SidebarUL1.find()
        sidebar?.map((data, index) => {
            return data
        })
        res.status(200).json({
            code: 200,
            message: 'Sidebar fetched successfully',
            data: sidebar
        })
    } catch (error) {
        res.status(500).json({
            code: 500,
            message: error.message ?? 'Somthing went wrong, Please try again',
        })
    }
})


// ============ Authentication =============

// Register endpoint
app.post('/auth/register', async (req, res) => {
    try {
        const { name, email, password } = req.body

        // Check if user already exists
        const existingUser = await User.findOne({ email })
        if (existingUser) {
            return res.status(400).json({
                code: 400,
                message: 'User already exists with this email'
            })
        }

        // Create new user
        const user = new User({
            name,
            email,
            password
        })

        const savedUser = await user.save()

        // Generate JWT token
        const token = jwt.sign(
            { userId: savedUser._id, email: savedUser.email },
            process.env.JWT_SECRET || 'your-secret-key',
            { expiresIn: '7d' }
        )

        res.status(201).json({
            code: 201,
            message: 'User registered successfully',
            data: {
                user: {
                    id: savedUser._id,
                    name: savedUser.name,
                    email: savedUser.email
                },
                token
            }
        })
    } catch (error) {
        res.status(500).json({
            code: 500,
            message: error.message ?? 'Something went wrong, Please try again'
        })
    }
})

// Login endpoint
app.post('/auth/login', async (req, res) => {
    try {
        const { email, password } = req.body

        // Find user by email
        const user = await User.findOne({ email })
        if (!user) {
            return res.status(401).json({
                code: 401,
                message: 'Invalid email or password'
            })
        }

        // Check password
        const isPasswordValid = await user.comparePassword(password)
        if (!isPasswordValid) {
            return res.status(401).json({
                code: 401,
                message: 'Invalid email or password'
            })
        }

        // Generate JWT token
        const token = jwt.sign(
            { userId: user._id, email: user.email },
            process.env.JWT_SECRET || 'your-secret-key',
            { expiresIn: '7d' }
        )

        res.status(200).json({
            code: 200,
            message: 'Login successful',
            data: {
                user: {
                    id: user._id,
                    name: user.name,
                    email: user.email
                },
                token
            }
        })
    } catch (error) {
        res.status(500).json({
            code: 500,
            message: error.message ?? 'Something went wrong, Please try again'
        })
    }
})

// Check authentication status
app.get('/auth/status', async (req, res) => {
    try {
        const token = req.headers.authorization?.split(' ')[1]

        if (!token) {
            return res.status(401).json({
                code: 401,
                message: 'No token provided'
            })
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key')
        const user = await User.findById(decoded.userId).select('-password')

        if (!user) {
            return res.status(401).json({
                code: 401,
                message: 'Invalid token'
            })
        }

        res.status(200).json({
            code: 200,
            message: 'Authenticated',
            data: {
                user: {
                    id: user._id,
                    name: user.name,
                    email: user.email
                }
            }
        })
    } catch (error) {
        res.status(401).json({
            code: 401,
            message: 'Invalid token'
        })
    }
})

// Logout endpoint (client-side token removal)
app.post('/auth/logout', (req, res) => {
    res.status(200).json({
        code: 200,
        message: 'Logged out successfully'
    })
})


// ============ User Account Management (Protected) =============

// Get user profile
app.get('/user/profile', async (req, res) => {
    try {
        const token = req.headers.authorization?.split(' ')[1]

        if (!token) {
            return res.status(401).json({
                code: 401,
                message: 'Authentication required'
            })
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key')
        const user = await User.findById(decoded.userId).select('-password')

        if (!user) {
            return res.status(404).json({
                code: 404,
                message: 'User not found'
            })
        }

        res.status(200).json({
            code: 200,
            message: 'Profile retrieved successfully',
            data: user
        })
    } catch (error) {
        if (error.name === 'JsonWebTokenError' || error.name === 'TokenExpiredError') {
            return res.status(401).json({
                code: 401,
                message: 'Invalid or expired token'
            })
        }
        res.status(500).json({
            code: 500,
            message: error.message || 'Something went wrong, Please try again'
        })
    }
})

// Update user profile
app.put('/user/profile', async (req, res) => {
    try {
        const token = req.headers.authorization?.split(' ')[1]

        if (!token) {
            return res.status(401).json({
                code: 401,
                message: 'Authentication required'
            })
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key')
        const user = await User.findById(decoded.userId)

        if (!user) {
            return res.status(404).json({
                code: 404,
                message: 'User not found'
            })
        }

        // Update allowed fields
        const allowedUpdates = ['name', 'phone', 'address', 'dateOfBirth', 'gender', 'bio', 'preferences', 'profilePicture']
        const updates = Object.keys(req.body)
        
        // Filter out any fields that are not in allowedUpdates (like email which cannot be changed)
        const validUpdates = updates.filter(update => allowedUpdates.includes(update))
        
        if (validUpdates.length === 0 && updates.length > 0) {
            return res.status(400).json({
                code: 400,
                message: 'No valid fields to update. Allowed fields: ' + allowedUpdates.join(', ')
            })
        }

        // Update user fields
        validUpdates.forEach(update => {
            if (update === 'address' && typeof req.body.address === 'object') {
                // Merge address object
                user.address = {
                    ...(user.address || {}),
                    ...req.body.address
                }
            } else if (update === 'preferences' && typeof req.body.preferences === 'object') {
                // Merge preferences object
                user.preferences = {
                    ...(user.preferences || {}),
                    ...req.body.preferences
                }
            } else if (req.body[update] !== undefined) {
                // Update other fields, handle empty strings for optional fields
                if (update === 'dateOfBirth' && req.body[update] === '') {
                    user[update] = null
                } else if (update === 'gender' && req.body[update] === '') {
                    user[update] = ''
                } else {
                    user[update] = req.body[update]
                }
            }
        })

        await user.save()

        const userResponse = user.toObject()
        delete userResponse.password

        res.status(200).json({
            code: 200,
            message: 'Profile updated successfully',
            data: userResponse
        })
    } catch (error) {
        if (error.name === 'JsonWebTokenError' || error.name === 'TokenExpiredError') {
            return res.status(401).json({
                code: 401,
                message: 'Invalid or expired token'
            })
        }
        if (error.name === 'ValidationError') {
            return res.status(400).json({
                code: 400,
                message: error.message
            })
        }
        res.status(500).json({
            code: 500,
            message: error.message || 'Something went wrong, Please try again'
        })
    }
})

// Change password
app.put('/user/change-password', async (req, res) => {
    try {
        const token = req.headers.authorization?.split(' ')[1]

        if (!token) {
            return res.status(401).json({
                code: 401,
                message: 'Authentication required'
            })
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key')
        const user = await User.findById(decoded.userId)

        if (!user) {
            return res.status(404).json({
                code: 404,
                message: 'User not found'
            })
        }

        const { currentPassword, newPassword, confirmPassword } = req.body

        if (!currentPassword || !newPassword || !confirmPassword) {
            return res.status(400).json({
                code: 400,
                message: 'All password fields are required'
            })
        }

        if (newPassword.length < 6) {
            return res.status(400).json({
                code: 400,
                message: 'New password must be at least 6 characters long'
            })
        }

        if (newPassword !== confirmPassword) {
            return res.status(400).json({
                code: 400,
                message: 'New password and confirm password do not match'
            })
        }

        // Verify current password
        const isPasswordValid = await user.comparePassword(currentPassword)
        if (!isPasswordValid) {
            return res.status(401).json({
                code: 401,
                message: 'Current password is incorrect'
            })
        }

        // Update password
        user.password = newPassword
        await user.save()

        res.status(200).json({
            code: 200,
            message: 'Password changed successfully'
        })
    } catch (error) {
        if (error.name === 'JsonWebTokenError' || error.name === 'TokenExpiredError') {
            return res.status(401).json({
                code: 401,
                message: 'Invalid or expired token'
            })
        }
        res.status(500).json({
            code: 500,
            message: error.message || 'Something went wrong, Please try again'
        })
    }
})

// Get user statistics
app.get('/user/statistics', async (req, res) => {
    try {
        const token = req.headers.authorization?.split(' ')[1]

        if (!token) {
            return res.status(401).json({
                code: 401,
                message: 'Authentication required'
            })
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key')
        const user = await User.findById(decoded.userId)

        if (!user) {
            return res.status(404).json({
                code: 404,
                message: 'User not found'
            })
        }

        // Get user's appointments
        const totalAppointments = await Appointment.countDocuments({ userId: user._id })
        const upcomingAppointments = await Appointment.countDocuments({
            userId: user._id,
            date: { $gte: new Date() },
            status: { $in: ['pending', 'confirmed'] }
        })
        const completedAppointments = await Appointment.countDocuments({
            userId: user._id,
            status: 'completed'
        })
        const cancelledAppointments = await Appointment.countDocuments({
            userId: user._id,
            status: 'cancelled'
        })

        // Get recent appointments
        const recentAppointments = await Appointment.find({ userId: user._id })
            .sort({ bookedAt: -1 })
            .limit(5)
            .select('doctor date time status reason')

        const statistics = {
            totalAppointments,
            upcomingAppointments,
            completedAppointments,
            cancelledAppointments,
            recentAppointments,
            accountCreated: user.createdAt,
            lastUpdated: user.updatedAt
        }

        res.status(200).json({
            code: 200,
            message: 'Statistics retrieved successfully',
            data: statistics
        })
    } catch (error) {
        if (error.name === 'JsonWebTokenError' || error.name === 'TokenExpiredError') {
            return res.status(401).json({
                code: 401,
                message: 'Invalid or expired token'
            })
        }
        res.status(500).json({
            code: 500,
            message: error.message || 'Something went wrong, Please try again'
        })
    }
})


// ============ Appointment Booking (Protected) =============

app.post('/appointment/book', async (req, res) => {
    try {
        const token = req.headers.authorization?.split(' ')[1]

        if (!token) {
            return res.status(401).json({
                code: 401,
                message: 'Authentication required'
            })
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key')
        const user = await User.findById(decoded.userId)

        if (!user) {
            return res.status(401).json({
                code: 401,
                message: 'Invalid token'
            })
        }

        // Save appointment data to database
        const appointment = new Appointment({
            ...req.body,
            userId: user._id,
            userName: user.name,
            userEmail: user.email
        })

        const savedAppointment = await appointment.save()

        res.status(201).json({
            code: 201,
            message: 'Appointment booked successfully',
            data: savedAppointment
        })
    } catch (error) {
        res.status(500).json({
            code: 500,
            message: error.message ?? 'Something went wrong, Please try again'
        })
    }
})


// ============ Admin Authentication =============

// Admin Registration
app.post('/admin/register', async (req, res) => {
    try {
        const { name, email, password, role, secretKey } = req.body

        // Validate secret key
        const ADMIN_SECRET_KEY = 'SPRING_MEDICAL_ADMIN_2025' // Static secret key
        
        if (!secretKey || secretKey !== ADMIN_SECRET_KEY) {
            return res.status(400).json({
                code: 400,
                message: 'Invalid secret key. Access denied.'
            })
        }

        // Check if admin already exists
        const existingAdmin = await Admin.findOne({ email })
        if (existingAdmin) {
            return res.status(400).json({
                code: 400,
                message: 'Admin with this email already exists'
            })
        }

        // Hash password
        const saltRounds = 10
        const hashedPassword = await bcrypt.hash(password, saltRounds)

        // Create new admin
        const newAdmin = new Admin({
            name,
            email,
            password: hashedPassword,
            role: role || 'admin'
        })

        const savedAdmin = await newAdmin.save()

        // Remove password from response
        const adminResponse = savedAdmin.toObject()
        delete adminResponse.password

        res.status(201).json({
            code: 201,
            message: 'Admin registered successfully',
            data: adminResponse
        })
    } catch (error) {
        res.status(500).json({
            code: 500,
            message: error.message ?? 'Something went wrong, Please try again'
        })
    }
})

// Admin Login
app.post('/admin/login', async (req, res) => {
    try {
        const { email, password } = req.body

        // Find admin by email
        const admin = await Admin.findOne({ email, isActive: true })
        if (!admin) {
            return res.status(401).json({
                code: 401,
                message: 'Invalid email or password'
            })
        }

        // Check password
        const isPasswordValid = await bcrypt.compare(password, admin.password)
        if (!isPasswordValid) {
            return res.status(401).json({
                code: 401,
                message: 'Invalid email or password'
            })
        }

        // Update last login
        admin.lastLogin = new Date()
        await admin.save()

        // Generate JWT token
        const token = jwt.sign(
            {
                adminId: admin._id,
                email: admin.email,
                role: admin.role,
                name: admin.name
            },
            process.env.JWT_SECRET || 'your-admin-secret-key',
            { expiresIn: '24h' }
        )

        // Remove password from response
        const adminResponse = admin.toObject()
        delete adminResponse.password

        res.status(200).json({
            code: 200,
            message: 'Login successful',
            data: {
                admin: adminResponse,
                token
            }
        })
    } catch (error) {
        res.status(500).json({
            code: 500,
            message: error.message ?? 'Something went wrong, Please try again'
        })
    }
})

// Verify Admin Token (Protected route)
app.get('/admin/verify', async (req, res) => {
    try {
        const token = req.headers.authorization?.split(' ')[1]

        if (!token) {
            return res.status(401).json({
                code: 401,
                message: 'No token provided'
            })
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-admin-secret-key')
        const admin = await Admin.findById(decoded.adminId)

        if (!admin || !admin.isActive) {
            return res.status(401).json({
                code: 401,
                message: 'Invalid token'
            })
        }

        // Remove password from response
        const adminResponse = admin.toObject()
        delete adminResponse.password

        res.status(200).json({
            code: 200,
            message: 'Token is valid',
            data: adminResponse
        })
    } catch (error) {
        res.status(401).json({
            code: 401,
            message: 'Invalid token'
        })
    }
})

// Get Admin Dashboard Data (Protected)
app.get('/getdata/dashboard', async (req, res) => {
    try {
        const token = req.headers.authorization?.split(' ')[1]

        if (!token) {
            return res.status(401).json({
                code: 401,
                message: 'Authentication required'
            })
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-admin-secret-key')
        const admin = await Admin.findById(decoded.adminId)

        if (!admin || !admin.isActive) {
            return res.status(401).json({
                code: 401,
                message: 'Invalid token'
            })
        }

        // Get dashboard data
        const dashboardData = await Dashboard1.find()
        const sidebarData = await SidebarUL1.find()
        const navbarData = await Navbar.find()

        res.status(200).json({
            code: 200,
            message: 'Dashboard data retrieved successfully',
            data: {
                dashboard: dashboardData,
                sidebar: sidebarData,
                navbar: navbarData
            }
        })
    } catch (error) {
        res.status(500).json({
            code: 500,
            message: error.message ?? 'Something went wrong, Please try again'
        })
    }
})


// ============ Admin Panel API Endpoints =============

// Get all patients for admin panel
app.get('/admin/patients', async (req, res) => {
    try {
        const token = req.headers.authorization?.split(' ')[1]

        if (!token) {
            return res.status(401).json({
                code: 401,
                message: 'Authentication required'
            })
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-admin-secret-key')
        const admin = await Admin.findById(decoded.adminId)

        if (!admin || !admin.isActive) {
            return res.status(401).json({
                code: 401,
                message: 'Invalid token'
            })
        }

        const { page = 1, limit = 10, status, doctor, sortBy = 'createdAt', sortOrder = 'desc' } = req.query
        
        // Build filter object
        const filter = {}
        if (status) filter.status = status
        if (doctor) filter.doctorName = { $regex: doctor, $options: 'i' }

        // Build sort object
        const sort = {}
        sort[sortBy] = sortOrder === 'desc' ? -1 : 1

        const patients = await AdminPatient.find(filter)
            .sort(sort)
            .limit(limit * 1)
            .skip((page - 1) * limit)
            .populate('confirmedBy', 'name email')

        const total = await AdminPatient.countDocuments(filter)

        res.status(200).json({
            code: 200,
            message: 'Patients retrieved successfully',
            data: {
                patients,
                pagination: {
                    currentPage: parseInt(page),
                    totalPages: Math.ceil(total / limit),
                    totalPatients: total,
                    hasNext: page < Math.ceil(total / limit),
                    hasPrev: page > 1
                }
            }
        })
    } catch (error) {
        res.status(500).json({
            code: 500,
            message: error.message ?? 'Something went wrong, Please try again'
        })
    }
})

// Get single patient details
app.get('/admin/patients/:id', async (req, res) => {
    try {
        const token = req.headers.authorization?.split(' ')[1]

        if (!token) {
            return res.status(401).json({
                code: 401,
                message: 'Authentication required'
            })
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-admin-secret-key')
        const admin = await Admin.findById(decoded.adminId)

        if (!admin || !admin.isActive) {
            return res.status(401).json({
                code: 401,
                message: 'Invalid token'
            })
        }

        const patient = await AdminPatient.findById(req.params.id)
            .populate('confirmedBy', 'name email')

        if (!patient) {
            return res.status(404).json({
                code: 404,
                message: 'Patient not found'
            })
        }

        res.status(200).json({
            code: 200,
            message: 'Patient retrieved successfully',
            data: patient
        })
    } catch (error) {
        res.status(500).json({
            code: 500,
            message: error.message ?? 'Something went wrong, Please try again'
        })
    }
})

// Update patient status (accept/reject)
app.put('/admin/patients/:id/status', async (req, res) => {
    try {
        const token = req.headers.authorization?.split(' ')[1]

        if (!token) {
            return res.status(401).json({
                code: 401,
                message: 'Authentication required'
            })
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-admin-secret-key')
        const admin = await Admin.findById(decoded.adminId)

        if (!admin || !admin.isActive) {
            return res.status(401).json({
                code: 401,
                message: 'Invalid token'
            })
        }

        const { status, adminNotes, rejectionReason, followUpRequired, followUpDate, consultationFee } = req.body

        const patient = await AdminPatient.findById(req.params.id)
        if (!patient) {
            return res.status(404).json({
                code: 404,
                message: 'Patient not found'
            })
        }

        // Update patient data
        patient.status = status
        if (adminNotes) patient.adminNotes = adminNotes
        if (rejectionReason) patient.rejectionReason = rejectionReason
        if (followUpRequired !== undefined) patient.followUpRequired = followUpRequired
        if (followUpDate) patient.followUpDate = followUpDate
        if (consultationFee) patient.consultationFee = consultationFee

        if (status === 'confirmed') {
            patient.confirmedBy = admin._id
            patient.confirmedAt = new Date()
        }

        await patient.save()

        // Also update the original appointment
        await Appointment.findByIdAndUpdate(patient.appointmentId, {
            status: status,
            adminNotes: adminNotes || '',
            confirmedBy: status === 'confirmed' ? admin._id : null,
            confirmedAt: status === 'confirmed' ? new Date() : null,
            rejectionReason: rejectionReason || ''
        })

        res.status(200).json({
            code: 200,
            message: 'Patient status updated successfully',
            data: patient
        })
    } catch (error) {
        res.status(500).json({
            code: 500,
            message: error.message ?? 'Something went wrong, Please try again'
        })
    }
})

// Delete patient
app.delete('/admin/patients/:id', async (req, res) => {
    try {
        const token = req.headers.authorization?.split(' ')[1]

        if (!token) {
            return res.status(401).json({
                code: 401,
                message: 'Authentication required'
            })
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-admin-secret-key')
        const admin = await Admin.findById(decoded.adminId)

        if (!admin || !admin.isActive) {
            return res.status(401).json({
                code: 401,
                message: 'Invalid token'
            })
        }

        const patient = await AdminPatient.findById(req.params.id)
        if (!patient) {
            return res.status(404).json({
                code: 404,
                message: 'Patient not found'
            })
        }

        // Also delete the original appointment
        await Appointment.findByIdAndDelete(patient.appointmentId)
        await AdminPatient.findByIdAndDelete(req.params.id)

        res.status(200).json({
            code: 200,
            message: 'Patient deleted successfully'
        })
    } catch (error) {
        res.status(500).json({
            code: 500,
            message: error.message ?? 'Something went wrong, Please try again'
        })
    }
})

// Get all doctors for admin panel
app.get('/admin/doctors', async (req, res) => {
    try {
        const token = req.headers.authorization?.split(' ')[1]

        if (!token) {
            return res.status(401).json({
                code: 401,
                message: 'Authentication required'
            })
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-admin-secret-key')
        const admin = await Admin.findById(decoded.adminId)

        if (!admin || !admin.isActive) {
            return res.status(401).json({
                code: 401,
                message: 'Invalid token'
            })
        }

        const { page = 1, limit = 10, specialization, department, isActive } = req.query
        
        // Build filter object
        const filter = {}
        if (specialization) filter.specialization = { $regex: specialization, $options: 'i' }
        if (department) filter.department = { $regex: department, $options: 'i' }
        if (isActive !== undefined) filter.isActive = isActive === 'true'

        const doctors = await Doctor.find(filter)
            .limit(limit * 1)
            .skip((page - 1) * limit)
            .sort({ createdAt: -1 })

        const total = await Doctor.countDocuments(filter)

        res.status(200).json({
            code: 200,
            message: 'Doctors retrieved successfully',
            data: {
                doctors,
                pagination: {
                    currentPage: parseInt(page),
                    totalPages: Math.ceil(total / limit),
                    totalDoctors: total,
                    hasNext: page < Math.ceil(total / limit),
                    hasPrev: page > 1
                }
            }
        })
    } catch (error) {
        res.status(500).json({
            code: 500,
            message: error.message ?? 'Something went wrong, Please try again'
        })
    }
})

// Get dashboard statistics
app.get('/admin/dashboard/stats', async (req, res) => {
    try {
        const authHeader = req.headers.authorization
        
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({
                code: 401,
                message: 'Authentication required. Please provide a valid token.'
            })
        }

        const token = authHeader.split(' ')[1]

        if (!token) {
            return res.status(401).json({
                code: 401,
                message: 'Authentication required. Token is missing.'
            })
        }

        let decoded
        try {
            decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-admin-secret-key')
        } catch (jwtError) {
            if (jwtError.name === 'TokenExpiredError') {
                return res.status(401).json({
                    code: 401,
                    message: 'Token has expired. Please login again.'
                })
            } else if (jwtError.name === 'JsonWebTokenError') {
                return res.status(401).json({
                    code: 401,
                    message: 'Invalid token. Please login again.'
                })
            } else {
                return res.status(401).json({
                    code: 401,
                    message: 'Token verification failed. Please login again.'
                })
            }
        }

        const admin = await Admin.findById(decoded.adminId)

        if (!admin) {
            return res.status(401).json({
                code: 401,
                message: 'Admin not found. Please login again.'
            })
        }

        if (!admin.isActive) {
            return res.status(403).json({
                code: 403,
                message: 'Your account has been deactivated. Please contact support.'
            })
        }

        // Get real-time statistics with error handling
        let totalPatients = 0
        let totalDoctors = 0
        let totalAppointments = 0
        let pendingAppointments = 0
        let confirmedAppointments = 0
        let completedAppointments = 0
        let cancelledAppointments = 0

        try {
            totalPatients = await AdminPatient.countDocuments() || 0
            totalDoctors = await Doctor.countDocuments({ isActive: true }) || 0
            totalAppointments = await AdminPatient.countDocuments() || 0
            pendingAppointments = await AdminPatient.countDocuments({ status: 'pending' }) || 0
            confirmedAppointments = await AdminPatient.countDocuments({ status: 'confirmed' }) || 0
            completedAppointments = await AdminPatient.countDocuments({ status: 'completed' }) || 0
            cancelledAppointments = await AdminPatient.countDocuments({ status: 'cancelled' }) || 0
        } catch (dbError) {
            console.error('Error fetching basic statistics:', dbError)
            // Continue with default values (0)
        }

        // Calculate revenue with error handling
        let totalRevenue = 0
        let monthlyRevenue = 0
        let weeklyRevenue = 0
        let averageConsultationFee = 0
        let recentAppointments = []
        let doctorUtilization = []

        try {
            const revenueData = await AdminPatient.aggregate([
                { $match: { status: { $in: ['confirmed', 'completed'] } } },
                { $group: { _id: null, totalRevenue: { $sum: '$consultationFee' } } }
            ])
            totalRevenue = revenueData.length > 0 ? (revenueData[0].totalRevenue || 0) : 0
        } catch (error) {
            console.error('Error calculating total revenue:', error)
        }

        try {
            // Monthly revenue (current month)
            const currentMonth = new Date()
            currentMonth.setDate(1)
            currentMonth.setHours(0, 0, 0, 0)

            const monthlyRevenueData = await AdminPatient.aggregate([
                { 
                    $match: { 
                        status: { $in: ['confirmed', 'completed'] },
                        createdAt: { $gte: currentMonth }
                    } 
                },
                { $group: { _id: null, monthlyRevenue: { $sum: '$consultationFee' } } }
            ])
            monthlyRevenue = monthlyRevenueData.length > 0 ? (monthlyRevenueData[0].monthlyRevenue || 0) : 0
        } catch (error) {
            console.error('Error calculating monthly revenue:', error)
        }

        try {
            // Weekly revenue (current week)
            const currentWeek = new Date()
            currentWeek.setDate(currentWeek.getDate() - currentWeek.getDay())
            currentWeek.setHours(0, 0, 0, 0)

            const weeklyRevenueData = await AdminPatient.aggregate([
                { 
                    $match: { 
                        status: { $in: ['confirmed', 'completed'] },
                        createdAt: { $gte: currentWeek }
                    } 
                },
                { $group: { _id: null, weeklyRevenue: { $sum: '$consultationFee' } } }
            ])
            weeklyRevenue = weeklyRevenueData.length > 0 ? (weeklyRevenueData[0].weeklyRevenue || 0) : 0
        } catch (error) {
            console.error('Error calculating weekly revenue:', error)
        }

        try {
            // Average consultation fee
            const avgFeeData = await AdminPatient.aggregate([
                { $match: { consultationFee: { $gt: 0 } } },
                { $group: { _id: null, avgFee: { $avg: '$consultationFee' } } }
            ])
            averageConsultationFee = avgFeeData.length > 0 ? Math.round(avgFeeData[0].avgFee || 0) : 0
        } catch (error) {
            console.error('Error calculating average consultation fee:', error)
        }

        try {
            // Recent appointments (last 10)
            recentAppointments = await AdminPatient.find()
                .sort({ createdAt: -1 })
                .limit(10)
                .populate('confirmedBy', 'name')
                .lean() || []
        } catch (error) {
            console.error('Error fetching recent appointments:', error)
        }

        try {
            // Doctor utilization (top 5 doctors by patient count)
            doctorUtilization = await AdminPatient.aggregate([
                { $group: { _id: '$doctorName', patientCount: { $sum: 1 } } },
                { $sort: { patientCount: -1 } },
                { $limit: 5 }
            ]) || []
        } catch (error) {
            console.error('Error fetching doctor utilization:', error)
        }

        const stats = {
            totalPatients,
            totalDoctors,
            totalAppointments,
            pendingAppointments,
            confirmedAppointments,
            completedAppointments,
            cancelledAppointments,
            totalRevenue,
            monthlyRevenue,
            weeklyRevenue,
            averageConsultationFee,
            recentAppointments,
            doctorUtilization
        }

        res.status(200).json({
            code: 200,
            message: 'Dashboard statistics retrieved successfully',
            data: stats
        })
    } catch (error) {
        console.error('Dashboard Stats Error:', error)
        
        // Handle database connection errors
        if (error.name === 'MongoError' || error.name === 'MongooseError') {
            return res.status(500).json({
                code: 500,
                message: 'Database connection error. Please try again later.'
            })
        }

        // Handle validation errors
        if (error.name === 'ValidationError') {
            return res.status(400).json({
                code: 400,
                message: 'Data validation error: ' + error.message
            })
        }

        res.status(500).json({
            code: 500,
            message: error.message || 'Something went wrong while fetching dashboard statistics. Please try again.'
        })
    }
})

// Sync appointments to admin patients (run this once to migrate existing appointments)
app.post('/admin/sync-appointments', async (req, res) => {
    try {
        const token = req.headers.authorization?.split(' ')[1]

        if (!token) {
            return res.status(401).json({
                code: 401,
                message: 'Authentication required'
            })
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-admin-secret-key')
        const admin = await Admin.findById(decoded.adminId)

        if (!admin || !admin.isActive) {
            return res.status(401).json({
                code: 401,
                message: 'Invalid token'
            })
        }

        // Get all appointments that don't have corresponding admin patients
        const appointments = await Appointment.find()
        
        let syncedCount = 0
        for (const appointment of appointments) {
            const existingPatient = await AdminPatient.findOne({ appointmentId: appointment._id })
            
            if (!existingPatient) {
                const adminPatient = new AdminPatient({
                    appointmentId: appointment._id,
                    patientName: appointment.name,
                    patientEmail: appointment.email,
                    patientPhone: appointment.phone,
                    appointmentDate: appointment.date,
                    appointmentTime: appointment.time,
                    doctorName: appointment.doctor,
                    reason: appointment.reason,
                    gender: appointment.gender,
                    insurance: appointment.insurance,
                    status: appointment.status,
                    adminNotes: appointment.adminNotes || '',
                    confirmedBy: appointment.confirmedBy || null,
                    confirmedAt: appointment.confirmedAt || null,
                    rejectionReason: appointment.rejectionReason || '',
                    consultationFee: 0 // Default fee, can be updated later
                })
                
                await adminPatient.save()
                syncedCount++
            }
        }

        res.status(200).json({
            code: 200,
            message: `Successfully synced ${syncedCount} appointments to admin patients`
        })
    } catch (error) {
        res.status(500).json({
            code: 500,
            message: error.message ?? 'Something went wrong, Please try again'
        })
    }
})

// Get all appointments (for admin panel)
app.get('/appointments', async (req, res) => {
    try {
        const token = req.headers.authorization?.split(' ')[1]

        if (!token) {
            return res.status(401).json({
                code: 401,
                message: 'Authentication required'
            })
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-admin-secret-key')
        const admin = await Admin.findById(decoded.adminId)

        if (!admin || !admin.isActive) {
            return res.status(401).json({
                code: 401,
                message: 'Invalid token'
            })
        }

        const appointments = await Appointment.find().sort({ bookedAt: -1 })

        res.status(200).json({
            code: 200,
            message: 'Appointments retrieved successfully',
            data: appointments
        })
    } catch (error) {
        res.status(500).json({
            code: 500,
            message: error.message ?? 'Something went wrong, Please try again'
        })
    }
})

// Update appointment status
app.put('/appointments/:id/status', async (req, res) => {
    try {
        const token = req.headers.authorization?.split(' ')[1]

        if (!token) {
            return res.status(401).json({
                code: 401,
                message: 'Authentication required'
            })
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-admin-secret-key')
        const admin = await Admin.findById(decoded.adminId)

        if (!admin || !admin.isActive) {
            return res.status(401).json({
                code: 401,
                message: 'Invalid token'
            })
        }

        const { status } = req.body
        const appointment = await Appointment.findByIdAndUpdate(
            req.params.id,
            { status },
            { new: true }
        )

        if (!appointment) {
            return res.status(404).json({
                code: 404,
                message: 'Appointment not found'
            })
        }

        res.status(200).json({
            code: 200,
            message: 'Appointment status updated successfully',
            data: appointment
        })
    } catch (error) {
        res.status(500).json({
            code: 500,
            message: error.message ?? 'Something went wrong, Please try again'
        })
    }
})

// Add new doctor
app.post('/admin/doctors', async (req, res) => {
    try {
        const token = req.headers.authorization?.split(' ')[1]

        if (!token) {
            return res.status(401).json({
                code: 401,
                message: 'Authentication required'
            })
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-admin-secret-key')
        const admin = await Admin.findById(decoded.adminId)

        if (!admin || !admin.isActive) {
            return res.status(401).json({
                code: 401,
                message: 'Invalid token'
            })
        }

        const doctor = new Doctor(req.body)
        const savedDoctor = await doctor.save()

        res.status(201).json({
            code: 201,
            message: 'Doctor created successfully',
            data: savedDoctor
        })
    } catch (error) {
        res.status(500).json({
            code: 500,
            message: error.message ?? 'Something went wrong, Please try again'
        })
    }
})

// Update doctor
app.put('/admin/doctors/:id', async (req, res) => {
    try {
        const token = req.headers.authorization?.split(' ')[1]

        if (!token) {
            return res.status(401).json({
                code: 401,
                message: 'Authentication required'
            })
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-admin-secret-key')
        const admin = await Admin.findById(decoded.adminId)

        if (!admin || !admin.isActive) {
            return res.status(401).json({
                code: 401,
                message: 'Invalid token'
            })
        }

        const doctor = await Doctor.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        )

        if (!doctor) {
            return res.status(404).json({
                code: 404,
                message: 'Doctor not found'
            })
        }

        res.status(200).json({
            code: 200,
            message: 'Doctor updated successfully',
            data: doctor
        })
    } catch (error) {
        res.status(500).json({
            code: 500,
            message: error.message ?? 'Something went wrong, Please try again'
        })
    }
})

// Delete doctor
app.delete('/admin/doctors/:id', async (req, res) => {
    try {
        const token = req.headers.authorization?.split(' ')[1]

        if (!token) {
            return res.status(401).json({
                code: 401,
                message: 'Authentication required'
            })
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-admin-secret-key')
        const admin = await Admin.findById(decoded.adminId)

        if (!admin || !admin.isActive) {
            return res.status(401).json({
                code: 401,
                message: 'Invalid token'
            })
        }

        const doctor = await Doctor.findByIdAndDelete(req.params.id)

        if (!doctor) {
            return res.status(404).json({
                code: 404,
                message: 'Doctor not found'
            })
        }

        res.status(200).json({
            code: 200,
            message: 'Doctor deleted successfully'
        })
    } catch (error) {
        res.status(500).json({
            code: 500,
            message: error.message ?? 'Something went wrong, Please try again'
        })
    }
})

// Update doctor status
app.put('/admin/doctors/:id/status', async (req, res) => {
    try {
        const token = req.headers.authorization?.split(' ')[1]

        if (!token) {
            return res.status(401).json({
                code: 401,
                message: 'Authentication required'
            })
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-admin-secret-key')
        const admin = await Admin.findById(decoded.adminId)

        if (!admin || !admin.isActive) {
            return res.status(401).json({
                code: 401,
                message: 'Invalid token'
            })
        }

        const { isActive } = req.body
        const doctor = await Doctor.findByIdAndUpdate(
            req.params.id,
            { isActive },
            { new: true }
        )

        if (!doctor) {
            return res.status(404).json({
                code: 404,
                message: 'Doctor not found'
            })
        }

        res.status(200).json({
            code: 200,
            message: 'Doctor status updated successfully',
            data: doctor
        })
    } catch (error) {
        res.status(500).json({
            code: 500,
            message: error.message ?? 'Something went wrong, Please try again'
        })
    }
})

// Populate static doctor data
app.post('/admin/populate-doctors', async (req, res) => {
    try {
        const token = req.headers.authorization?.split(' ')[1]

        if (!token) {
            return res.status(401).json({
                code: 401,
                message: 'Authentication required'
            })
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-admin-secret-key')
        const admin = await Admin.findById(decoded.adminId)

        if (!admin || !admin.isActive) {
            return res.status(401).json({
                code: 401,
                message: 'Invalid token'
            })
        }

        // Static doctor data
        const doctorsData = [
            {
                name: "Dr. Sarah Johnson",
                email: "sarah.johnson@springmedical.com",
                phone: "+1-555-0101",
                specialization: "Cardiology",
                department: "Heart Center",
                experience: 15,
                qualification: "MD, FACC",
                consultationFee: 200,
                availability: {
                    monday: { start: "09:00", end: "17:00", available: true },
                    tuesday: { start: "09:00", end: "17:00", available: true },
                    wednesday: { start: "09:00", end: "17:00", available: true },
                    thursday: { start: "09:00", end: "17:00", available: true },
                    friday: { start: "09:00", end: "17:00", available: true },
                    saturday: { start: "10:00", end: "14:00", available: true },
                    sunday: { start: "", end: "", available: false }
                },
                bio: "Specialized in interventional cardiology with over 15 years of experience.",
                rating: 4.8,
                totalPatients: 1250
            },
            {
                name: "Dr. Michael Chen",
                email: "michael.chen@springmedical.com",
                phone: "+1-555-0102",
                specialization: "Neurology",
                department: "Brain & Spine Center",
                experience: 12,
                qualification: "MD, PhD",
                consultationFee: 180,
                availability: {
                    monday: { start: "08:00", end: "16:00", available: true },
                    tuesday: { start: "08:00", end: "16:00", available: true },
                    wednesday: { start: "08:00", end: "16:00", available: true },
                    thursday: { start: "08:00", end: "16:00", available: true },
                    friday: { start: "08:00", end: "16:00", available: true },
                    saturday: { start: "", end: "", available: false },
                    sunday: { start: "", end: "", available: false }
                },
                bio: "Expert in neurological disorders and brain surgery.",
                rating: 4.7,
                totalPatients: 980
            },
            {
                name: "Dr. Emily Rodriguez",
                email: "emily.rodriguez@springmedical.com",
                phone: "+1-555-0103",
                specialization: "Pediatrics",
                department: "Children's Health",
                experience: 10,
                qualification: "MD, FAAP",
                consultationFee: 150,
                availability: {
                    monday: { start: "09:00", end: "18:00", available: true },
                    tuesday: { start: "09:00", end: "18:00", available: true },
                    wednesday: { start: "09:00", end: "18:00", available: true },
                    thursday: { start: "09:00", end: "18:00", available: true },
                    friday: { start: "09:00", end: "18:00", available: true },
                    saturday: { start: "10:00", end: "15:00", available: true },
                    sunday: { start: "", end: "", available: false }
                },
                bio: "Dedicated pediatrician with expertise in child development.",
                rating: 4.9,
                totalPatients: 2100
            },
            {
                name: "Dr. James Wilson",
                email: "james.wilson@springmedical.com",
                phone: "+1-555-0104",
                specialization: "Orthopedics",
                department: "Bone & Joint Center",
                experience: 18,
                qualification: "MD, FACS",
                consultationFee: 220,
                availability: {
                    monday: { start: "08:30", end: "17:30", available: true },
                    tuesday: { start: "08:30", end: "17:30", available: true },
                    wednesday: { start: "08:30", end: "17:30", available: true },
                    thursday: { start: "08:30", end: "17:30", available: true },
                    friday: { start: "08:30", end: "17:30", available: true },
                    saturday: { start: "", end: "", available: false },
                    sunday: { start: "", end: "", available: false }
                },
                bio: "Specialized in sports medicine and joint replacement surgery.",
                rating: 4.6,
                totalPatients: 1680
            },
            {
                name: "Dr. Lisa Thompson",
                email: "lisa.thompson@springmedical.com",
                phone: "+1-555-0105",
                specialization: "Dermatology",
                department: "Skin Care Center",
                experience: 8,
                qualification: "MD, FAAD",
                consultationFee: 160,
                availability: {
                    monday: { start: "10:00", end: "18:00", available: true },
                    tuesday: { start: "10:00", end: "18:00", available: true },
                    wednesday: { start: "10:00", end: "18:00", available: true },
                    thursday: { start: "10:00", end: "18:00", available: true },
                    friday: { start: "10:00", end: "18:00", available: true },
                    saturday: { start: "09:00", end: "13:00", available: true },
                    sunday: { start: "", end: "", available: false }
                },
                bio: "Expert in cosmetic dermatology and skin cancer treatment.",
                rating: 4.8,
                totalPatients: 1450
            },
            {
                name: "Dr. Robert Martinez",
                email: "robert.martinez@springmedical.com",
                phone: "+1-555-0106",
                specialization: "Gastroenterology",
                department: "Digestive Health",
                experience: 14,
                qualification: "MD, FACG",
                consultationFee: 190,
                availability: {
                    monday: { start: "08:00", end: "16:00", available: true },
                    tuesday: { start: "08:00", end: "16:00", available: true },
                    wednesday: { start: "08:00", end: "16:00", available: true },
                    thursday: { start: "08:00", end: "16:00", available: true },
                    friday: { start: "08:00", end: "16:00", available: true },
                    saturday: { start: "", end: "", available: false },
                    sunday: { start: "", end: "", available: false }
                },
                bio: "Specialized in endoscopic procedures and digestive disorders.",
                rating: 4.7,
                totalPatients: 1120
            },
            {
                name: "Dr. Jennifer Lee",
                email: "jennifer.lee@springmedical.com",
                phone: "+1-555-0107",
                specialization: "Oncology",
                department: "Cancer Center",
                experience: 16,
                qualification: "MD, PhD",
                consultationFee: 250,
                availability: {
                    monday: { start: "09:00", end: "17:00", available: true },
                    tuesday: { start: "09:00", end: "17:00", available: true },
                    wednesday: { start: "09:00", end: "17:00", available: true },
                    thursday: { start: "09:00", end: "17:00", available: true },
                    friday: { start: "09:00", end: "17:00", available: true },
                    saturday: { start: "", end: "", available: false },
                    sunday: { start: "", end: "", available: false }
                },
                bio: "Leading oncologist specializing in breast cancer treatment.",
                rating: 4.9,
                totalPatients: 890
            },
            {
                name: "Dr. David Brown",
                email: "david.brown@springmedical.com",
                phone: "+1-555-0108",
                specialization: "Urology",
                department: "Urological Center",
                experience: 11,
                qualification: "MD, FACS",
                consultationFee: 170,
                availability: {
                    monday: { start: "08:30", end: "17:30", available: true },
                    tuesday: { start: "08:30", end: "17:30", available: true },
                    wednesday: { start: "08:30", end: "17:30", available: true },
                    thursday: { start: "08:30", end: "17:30", available: true },
                    friday: { start: "08:30", end: "17:30", available: true },
                    saturday: { start: "10:00", end: "14:00", available: true },
                    sunday: { start: "", end: "", available: false }
                },
                bio: "Expert in minimally invasive urological procedures.",
                rating: 4.6,
                totalPatients: 1350
            },
            {
                name: "Dr. Amanda Davis",
                email: "amanda.davis@springmedical.com",
                phone: "+1-555-0109",
                specialization: "Psychiatry",
                department: "Mental Health Center",
                experience: 9,
                qualification: "MD, PhD",
                consultationFee: 180,
                availability: {
                    monday: { start: "09:00", end: "18:00", available: true },
                    tuesday: { start: "09:00", end: "18:00", available: true },
                    wednesday: { start: "09:00", end: "18:00", available: true },
                    thursday: { start: "09:00", end: "18:00", available: true },
                    friday: { start: "09:00", end: "18:00", available: true },
                    saturday: { start: "", end: "", available: false },
                    sunday: { start: "", end: "", available: false }
                },
                bio: "Specialized in anxiety disorders and depression treatment.",
                rating: 4.8,
                totalPatients: 980
            },
            {
                name: "Dr. Christopher Taylor",
                email: "christopher.taylor@springmedical.com",
                phone: "+1-555-0110",
                specialization: "Emergency Medicine",
                department: "Emergency Department",
                experience: 13,
                qualification: "MD, FACEP",
                consultationFee: 200,
                availability: {
                    monday: { start: "06:00", end: "18:00", available: true },
                    tuesday: { start: "06:00", end: "18:00", available: true },
                    wednesday: { start: "06:00", end: "18:00", available: true },
                    thursday: { start: "06:00", end: "18:00", available: true },
                    friday: { start: "06:00", end: "18:00", available: true },
                    saturday: { start: "06:00", end: "18:00", available: true },
                    sunday: { start: "06:00", end: "18:00", available: true }
                },
                bio: "Emergency medicine specialist with trauma care expertise.",
                rating: 4.7,
                totalPatients: 2200
            },
            {
                name: "Dr. Maria Garcia",
                email: "maria.garcia@springmedical.com",
                phone: "+1-555-0111",
                specialization: "Obstetrics & Gynecology",
                department: "Women's Health Center",
                experience: 12,
                qualification: "MD, FACOG",
                consultationFee: 190,
                availability: {
                    monday: { start: "08:00", end: "17:00", available: true },
                    tuesday: { start: "08:00", end: "17:00", available: true },
                    wednesday: { start: "08:00", end: "17:00", available: true },
                    thursday: { start: "08:00", end: "17:00", available: true },
                    friday: { start: "08:00", end: "17:00", available: true },
                    saturday: { start: "09:00", end: "13:00", available: true },
                    sunday: { start: "", end: "", available: false }
                },
                bio: "Specialized in high-risk pregnancies and gynecological surgery.",
                rating: 4.9,
                totalPatients: 1650
            },
            {
                name: "Dr. Kevin Anderson",
                email: "kevin.anderson@springmedical.com",
                phone: "+1-555-0112",
                specialization: "Radiology",
                department: "Imaging Center",
                experience: 15,
                qualification: "MD, FRCR",
                consultationFee: 160,
                availability: {
                    monday: { start: "07:00", end: "19:00", available: true },
                    tuesday: { start: "07:00", end: "19:00", available: true },
                    wednesday: { start: "07:00", end: "19:00", available: true },
                    thursday: { start: "07:00", end: "19:00", available: true },
                    friday: { start: "07:00", end: "19:00", available: true },
                    saturday: { start: "08:00", end: "16:00", available: true },
                    sunday: { start: "08:00", end: "16:00", available: true }
                },
                bio: "Expert in MRI, CT scans, and diagnostic imaging.",
                rating: 4.8,
                totalPatients: 3200
            },
            {
                name: "Dr. Rachel White",
                email: "rachel.white@springmedical.com",
                phone: "+1-555-0113",
                specialization: "Endocrinology",
                department: "Diabetes Center",
                experience: 10,
                qualification: "MD, FACE",
                consultationFee: 170,
                availability: {
                    monday: { start: "09:00", end: "17:00", available: true },
                    tuesday: { start: "09:00", end: "17:00", available: true },
                    wednesday: { start: "09:00", end: "17:00", available: true },
                    thursday: { start: "09:00", end: "17:00", available: true },
                    friday: { start: "09:00", end: "17:00", available: true },
                    saturday: { start: "", end: "", available: false },
                    sunday: { start: "", end: "", available: false }
                },
                bio: "Specialized in diabetes management and thyroid disorders.",
                rating: 4.7,
                totalPatients: 1200
            },
            {
                name: "Dr. Thomas Clark",
                email: "thomas.clark@springmedical.com",
                phone: "+1-555-0114",
                specialization: "Pulmonology",
                department: "Respiratory Center",
                experience: 14,
                qualification: "MD, FCCP",
                consultationFee: 185,
                availability: {
                    monday: { start: "08:30", end: "17:30", available: true },
                    tuesday: { start: "08:30", end: "17:30", available: true },
                    wednesday: { start: "08:30", end: "17:30", available: true },
                    thursday: { start: "08:30", end: "17:30", available: true },
                    friday: { start: "08:30", end: "17:30", available: true },
                    saturday: { start: "", end: "", available: false },
                    sunday: { start: "", end: "", available: false }
                },
                bio: "Expert in lung diseases and respiratory therapy.",
                rating: 4.6,
                totalPatients: 1100
            },
            {
                name: "Dr. Susan Miller",
                email: "susan.miller@springmedical.com",
                phone: "+1-555-0115",
                specialization: "Ophthalmology",
                department: "Eye Care Center",
                experience: 11,
                qualification: "MD, FACS",
                consultationFee: 175,
                availability: {
                    monday: { start: "09:00", end: "18:00", available: true },
                    tuesday: { start: "09:00", end: "18:00", available: true },
                    wednesday: { start: "09:00", end: "18:00", available: true },
                    thursday: { start: "09:00", end: "18:00", available: true },
                    friday: { start: "09:00", end: "18:00", available: true },
                    saturday: { start: "10:00", end: "15:00", available: true },
                    sunday: { start: "", end: "", available: false }
                },
                bio: "Specialized in cataract surgery and retinal diseases.",
                rating: 4.8,
                totalPatients: 1450
            },
            {
                name: "Dr. Mark Johnson",
                email: "mark.johnson@springmedical.com",
                phone: "+1-555-0116",
                specialization: "Anesthesiology",
                department: "Anesthesia Department",
                experience: 16,
                qualification: "MD, FASA",
                consultationFee: 200,
                availability: {
                    monday: { start: "06:00", end: "18:00", available: true },
                    tuesday: { start: "06:00", end: "18:00", available: true },
                    wednesday: { start: "06:00", end: "18:00", available: true },
                    thursday: { start: "06:00", end: "18:00", available: true },
                    friday: { start: "06:00", end: "18:00", available: true },
                    saturday: { start: "07:00", end: "15:00", available: true },
                    sunday: { start: "07:00", end: "15:00", available: true }
                },
                bio: "Expert in pain management and surgical anesthesia.",
                rating: 4.7,
                totalPatients: 2800
            },
            {
                name: "Dr. Patricia Moore",
                email: "patricia.moore@springmedical.com",
                phone: "+1-555-0117",
                specialization: "Rheumatology",
                department: "Arthritis Center",
                experience: 13,
                qualification: "MD, FACR",
                consultationFee: 180,
                availability: {
                    monday: { start: "08:00", end: "16:00", available: true },
                    tuesday: { start: "08:00", end: "16:00", available: true },
                    wednesday: { start: "08:00", end: "16:00", available: true },
                    thursday: { start: "08:00", end: "16:00", available: true },
                    friday: { start: "08:00", end: "16:00", available: true },
                    saturday: { start: "", end: "", available: false },
                    sunday: { start: "", end: "", available: false }
                },
                bio: "Specialized in autoimmune diseases and joint disorders.",
                rating: 4.6,
                totalPatients: 950
            },
            {
                name: "Dr. Daniel Lewis",
                email: "daniel.lewis@springmedical.com",
                phone: "+1-555-0118",
                specialization: "Nephrology",
                department: "Kidney Center",
                experience: 12,
                qualification: "MD, FASN",
                consultationFee: 190,
                availability: {
                    monday: { start: "09:00", end: "17:00", available: true },
                    tuesday: { start: "09:00", end: "17:00", available: true },
                    wednesday: { start: "09:00", end: "17:00", available: true },
                    thursday: { start: "09:00", end: "17:00", available: true },
                    friday: { start: "09:00", end: "17:00", available: true },
                    saturday: { start: "", end: "", available: false },
                    sunday: { start: "", end: "", available: false }
                },
                bio: "Expert in kidney diseases and dialysis treatment.",
                rating: 4.8,
                totalPatients: 850
            },
            {
                name: "Dr. Michelle Hall",
                email: "michelle.hall@springmedical.com",
                phone: "+1-555-0119",
                specialization: "Hematology",
                department: "Blood Disorders Center",
                experience: 15,
                qualification: "MD, PhD",
                consultationFee: 210,
                availability: {
                    monday: { start: "08:30", end: "17:30", available: true },
                    tuesday: { start: "08:30", end: "17:30", available: true },
                    wednesday: { start: "08:30", end: "17:30", available: true },
                    thursday: { start: "08:30", end: "17:30", available: true },
                    friday: { start: "08:30", end: "17:30", available: true },
                    saturday: { start: "", end: "", available: false },
                    sunday: { start: "", end: "", available: false }
                },
                bio: "Specialized in blood cancers and bleeding disorders.",
                rating: 4.9,
                totalPatients: 720
            }
        ]

        // Check if doctors already exist
        const existingDoctors = await Doctor.countDocuments()
        if (existingDoctors > 0) {
            return res.status(400).json({
                code: 400,
                message: 'Doctors already exist in the database'
            })
        }

        // Insert doctors
        const insertedDoctors = await Doctor.insertMany(doctorsData)

        res.status(201).json({
            code: 201,
            message: `Successfully populated ${insertedDoctors.length} doctors`,
            data: insertedDoctors
        })
    } catch (error) {
        res.status(500).json({
            code: 500,
            message: error.message ?? 'Something went wrong, Please try again'
        })
    }
})

// Error handling middleware
app.use((err, req, res, next) => {
    console.error('Error:', err.message);

    // Handle CORS errors
    if (err.message === 'Not allowed by CORS') {
        return res.status(403).json({
            code: 403,
            message: 'CORS policy violation'
        });
    }

    // Handle other errors
    res.status(500).json({
        code: 500,
        message: 'Internal server error',
        error: process.env.NODE_ENV === 'development' ? err.message : 'Something went wrong'
    });
});

// Start server
app.listen(port, () => {
    console.log('\n' + '='.repeat(50))
    console.log(`🚀 Server is running on port ${port}`)
    console.log(`📡 API Endpoint: http://localhost:${port}`)
    console.log('='.repeat(50))
    
    // Check MongoDB connection status
    if (mongoose.connection.readyState === 1) {
        console.log('✅ MongoDB: Connected')
    } else if (mongoose.connection.readyState === 2) {
        console.log('⏳ MongoDB: Connecting...')
    } else {
        console.log('⚠️  MongoDB: Not connected')
        console.log('   The server will start, but database operations will fail.')
        console.log('   To fix this, start MongoDB:')
        console.log('   1. Windows: Open Services and start MongoDB')
        console.log('   2. Or run: mongod')
        console.log('   3. Or use MongoDB Atlas (cloud)')
    }
    console.log('='.repeat(50) + '\n')
});