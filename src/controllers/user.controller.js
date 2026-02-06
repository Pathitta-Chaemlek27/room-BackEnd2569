const prisma = require("../prisma");

const multer = require("multer");

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "images/"); // Store files in the 'images' directory
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(
      null,
      file.fieldname +
        "-" +
        uniqueSuffix +
        "." +
        file.originalname.split(".").pop(),
    );
  },
});

const upload = multer({ storage: storage });

// GET /users
exports.getUsers = async (req, res) => {
  try {
    const users = await prisma.user.findMany({
      include: { bookings: { include: { user : true } } },
    });

const usersWithUrl = users.map(user => ({
      ...user,
      pictureUrl: user.picture ? `${req.protocol}://${req.get('host')}/images/${user.picture}` : null
    }));


    res.json({
      status: "success",
      message: "Users retrieved successfully",
      data: usersWithUrl,
    });
  } catch (error) {
    console.error("Error fetching users:", error);
    res.status(500).json({
      status: "error",
      message: "Failed to retrieve users",
    });
  }
};

// GET /users/:id
exports.getUserById = async (req, res) => {
  const userId = parseInt(req.params.id, 10);
  if (isNaN(userId)) {
    return res.status(400).json({
      status: "error",
      message: "Invalid user id",
    });
  }
  try {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      include: { bookings: { include: { user : true } } },
    });
    if (!user) {
      return res.status(404).json({
        status: "error",
        message: "User not found",
      });
    }

// ส่งรูปภาพกลับไปด้วยเป็น URL
    if (user.picture) {
      user.pictureUrl = `${req.protocol}://${req.get("host")}/images/${user.picture}`;
    }

    res.json({
      status: "success",
      message: "User retrieved successfully",
      data: user,
    });
  } catch (error) {
    console.error("Error fetching user:", error);
    res.status(500).json({
      status: "error",
      message: "Failed to retrieve user",
    });
  }
};

// POST /users
exports.createUser = async (req, res) => {
  upload.single("picture")(req, res, async (err) => {
    if (err) {
      return res.status(400).json({ error: err.message });
    }

    const { name, email, password, tel, role } = req.body;
    const picture = req.file ? req.file.filename : null; // Get filename if uploaded
    try {
      const newUser = await prisma.user.create({
        data: { name, email, password, tel, role, picture, },
      });

      res.status(201).json({
        status: "success",
        message: "User created successfully",
        data: newUser,
      });
    } catch (error) {
      console.error("Error creating user:", error);
      res.status(500).json({
        status: "error",
        message: "Failed to create user",
      });
    }
  });
};

// PUT /users/:id
exports.updateUser = async (req, res) => {
  const userId = parseInt(req.params.id, 10);
  const { name, email, password, tel, role } = req.body;
  if (isNaN(userId)) {
    return res.status(400).json({
      status: "error",
      message: "Invalid user id",
    });
  }
  try {
    const updatedUser = await prisma.user.update({
      where: { id: userId },
      data: { name, email, password, tel, role },
    });
    res.json({
      status: "success",
      message: "User updated successfully",
      data: updatedUser,
    });
  } catch (error) {
    console.error("Error updating user:", error);
    res.status(500).json({
      status: "error",
      message: "Failed to update user",
    });
  }
};

// DELETE /users/:id
exports.deleteUser = async (req, res) => {
  const userId = parseInt(req.params.id, 10);
  if (isNaN(userId)) {
    return res.status(400).json({
      status: "error",
      message: "Invalid user id",
    });
  }
  try {
    await prisma.user.delete({
      where: { id: userId },
    });
    res.json({
      status: "success",
      message: "User deleted successfully",
    });
  } catch (error) {
    console.error("Error deleting user:", error);
    res.status(500).json({
      status: "error",
      message: "Failed to delete user",
    });
  }
};
