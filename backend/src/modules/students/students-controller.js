const asyncHandler = require("express-async-handler");
const { getAllStudents, addNewStudent, getStudentDetail, setStudentStatus, updateStudent } = require("./students-service");

const handleGetAllStudents = asyncHandler(async (req, res) => {
    
    const { name, className, section, roll } = req.query;
    const payload = {
        name,
        className,
        section,
        roll
    };
    const students = await getAllStudents(payload);

    res.status(200).json({
        success: true,
        data: students
    });
});

const handleAddStudent = asyncHandler(async (req, res) => {
    
    const payload = req.body;
    const result = await addNewStudent(payload);

    res.status(201).json({
        success: true,
        message: result.message
    });
});

const handleUpdateStudent = asyncHandler(async (req, res) => {
    
    const studentId = req.params.id;
    const payload = {
        ...req.body,
        id: studentId
    };
    
    const result = await updateStudent(payload);

    res.status(200).json({
        success: true,
        message: result.message
    });
});

const handleGetStudentDetail = asyncHandler(async (req, res) => {
    
    const studentId = req.params.id; 
    const student = await getStudentDetail(studentId);
     
    res.status(200).json({
        success: true,
        data: student
    });
});

const handleStudentStatus = asyncHandler(async (req, res) => {
    
    const userId = req.params.id;
    const { status, reviewerId } = req.body;
    
    const payload = {
        userId,
        reviewerId,
        status
    };
    const result = await setStudentStatus(payload);
    
    res.status(200).json({
        success: true,
        message: result.message
    });
});

module.exports = {
    handleGetAllStudents,
    handleGetStudentDetail,
    handleAddStudent,
    handleStudentStatus,
    handleUpdateStudent,
};