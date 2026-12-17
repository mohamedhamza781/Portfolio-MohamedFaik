const asyncHandler = require('../../shared/utils/asyncHandler');
const ApiError = require('../../shared/utils/ApiError');
const generateToken = require('./generateToken');
const Admin = require('./auth.model');

// @desc    Login admin & get token
// @route   POST /api/auth/login
// @access  Public
const login = asyncHandler(async (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    throw new ApiError(400, 'الرجاء إدخال اسم المستخدم وكلمة المرور');
  }

  const admin = await Admin.scope('withPassword').findOne({ where: { username: String(username).trim() } });

  if (!admin || !(await admin.matchPassword(password))) {
    throw new ApiError(401, 'بيانات الدخول غير صحيحة');
  }

  res.json({
    success: true,
    data: {
      id: admin.id,
      username: admin.username,
      email: admin.email,
      token: generateToken(admin.id),
    },
  });
});

// @desc    Get currently logged-in admin
// @route   GET /api/auth/me
// @access  Private
const getMe = asyncHandler(async (req, res) => {
  res.json({
    success: true,
    data: {
      id: req.admin.id,
      username: req.admin.username,
      email: req.admin.email,
    },
  });
});

// @desc    Change password
// @route   PUT /api/auth/change-password
// @access  Private
const changePassword = asyncHandler(async (req, res) => {
  const { currentPassword, newPassword } = req.body;

  if (!currentPassword || !newPassword) {
    throw new ApiError(400, 'الرجاء إدخال كلمة المرور الحالية والجديدة');
  }
  if (newPassword.length < 6) {
    throw new ApiError(400, 'كلمة المرور الجديدة يجب أن تكون 6 أحرف على الأقل');
  }

  const admin = await Admin.scope('withPassword').findByPk(req.admin.id);
  if (!(await admin.matchPassword(currentPassword))) {
    throw new ApiError(401, 'كلمة المرور الحالية غير صحيحة');
  }

  await admin.update({ password: newPassword });

  res.json({ success: true, message: 'تم تغيير كلمة المرور بنجاح' });
});

// @desc    Change username (requires current password as confirmation)
// @route   PUT /api/auth/update-username
// @access  Private
const updateUsername = asyncHandler(async (req, res) => {
  const { newUsername, currentPassword } = req.body;

  if (!newUsername || !currentPassword) {
    throw new ApiError(400, 'الرجاء إدخال اسم المستخدم الجديد وكلمة المرور الحالية');
  }
  if (newUsername.trim().length < 3) {
    throw new ApiError(400, 'اسم المستخدم يجب أن يكون 3 أحرف على الأقل');
  }

  const admin = await Admin.scope('withPassword').findByPk(req.admin.id);
  if (!(await admin.matchPassword(currentPassword))) {
    throw new ApiError(401, 'كلمة المرور الحالية غير صحيحة');
  }

  await admin.update({ username: newUsername.trim() });

  res.json({
    success: true,
    data: { id: admin.id, username: admin.username, email: admin.email },
    message: 'تم تغيير اسم المستخدم بنجاح',
  });
});

module.exports = { login, getMe, changePassword, updateUsername };