
import StudentMS from '../models/student-ms.js'

export const getHomeMessage = async (req, res) => {
  res.status(200).json({
    message: 'Welcome to Student Management System'
  });
}

export const getAllstudent = async (req, res) => {
  try {
    const allStudents = await StudentMS.find();

    if(allStudents?.length > 0){
      res.status(200).json({
        success: true,
        message: 'Data of all Registered Students',
        data: allStudents
      });
    } else {
      res.status(404).json({
        success: false,
        message: 'Sorry no Students Data Found!'
      });
    }
    
  } catch (e) {
    console.log(e);
    res.status(500).json({
      success: false,
      message: 'Something went wrong, Please try Again!'
    });
  }
}

export const getSingleStudent = async (req, res) => {
  try {
    const findStudent = await StudentMS.findById(req.params.id)

    if (!findStudent) {
      return res.status(404).json({
        success: false,
        message: 'Sorry no Student fround in the Data Base!'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Student Data Fetched Successfully!',
      data: findStudent
    });

  } catch (e) {
    console.log(e)
    res.status(500).json({
      success: false,
      message: 'Something went wrong, Please try Again!'
    });

  }
}

export const addNewStudent = async (req, res) => {
  try {
    const newStudentData = req.body;
    const registerNewStudent = await StudentMS.create(newStudentData);

    if (registerNewStudent) {
      res.status(201).json({
        success: true,
        message: 'New student Data Entered Successfully!',
        data: registerNewStudent
      });
    }


  } catch (e) {
    console.log(e)
    res.status(500).json({
      success: false,
      message: 'Something went wrong, Please try Again!'
    })
  }
}

export const updateStudent = async (req, res) => {
  try {
    const {id} = req.params;
    const updateData = req.body;
    const updateStudent = await StudentMS.findByIdAndUpdate(id,updateData, {new:true});

    if(!updateStudent){
      return res.status(404).json({
        success: false,
        message: 'Student dose not exist'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Student Details updated successfully',
      data: updateStudent
    });

  } catch (e) {
    console.log(e);
    res.status(500).json({
      success: false,
      message: 'Something went wrong, Please try Again!'
    });
  }

}

export const uploadStudentResult = async (req, res) => {
  try {
    const {id} = req.params;
    const uploadingResultData = req.body;
    const uploadResult = await StudentMS.findByIdAndUpdate(id, 
      {$push:{results: uploadingResultData}}, {new:true}); 

    if (!uploadResult){
      return res.status(404).json({
        success: false,
        message: 'Student cant be Found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Result Uploaded Successfully!',
      data: uploadResult
    });

  } catch (e) {
    console.log(e);
    res.status(500).json({
      success: false,
      message: 'Sorry Something Went wrong, Please try Again!'
    });
  }
}

export const addNewLevelGrade = async (req, res) => {
  try {
    const {id, levelid} = req.params;
    const newGradeData = req.body;
    const addStudentGrade = await StudentMS.findByIdAndUpdate(id, {
      $push: {'results.$[levelId].courses': newGradeData}
    }, {
      arrayFilters: [{'levelId._id': levelid}],
      new:true,
      runValidators: true
    });

    if(!addStudentGrade){
      return res.status(404).json({
        success: false,
        message: 'Sorry Student Not Found!'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Grade added Successfully!',
      data: addStudentGrade
    });


  } catch (e) {
    console.log(e)
    res.status(500).json({
      success: false,
      message: 'Sorry something went Wrong!'
    });
  }
}

export const deleteStudent = async (req, res) => {
  try {
    const {id} = req.params;
    const deleteStudentData = await StudentMS.findByIdAndDelete(id);

    if (!deleteStudentData){
      return res.status(404).json({
        success: false,
        message: 'Student dose not exist!'
      })
    }

    res.status(200).json({
      success: true,
      message: 'Student Data Deleted Successfully!',
      data: deleteStudentData
    })
    
  } catch (e) {
    console.log(e);
    res.status(500).json({
      success: false,
      message: 'Something went wrong, Please try Again!'
    });
  }
}