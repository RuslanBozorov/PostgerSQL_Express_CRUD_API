import pool from "../db/config.js";

const getById = async (req, res) => {
  const { userId } = req.params;
  const user = await pool.query(`select * from users1 where id=$1`, [+userId]);

  if (!user.rows.length) {
    return res.status(404).json({
      status: 404,
      message: "User topilmadi",
    });
  }

  res.status(200).json({
    status: 200,
    data: user.rows,
  });
};

const GET = async (req, res) => {
  try {
    const users = await pool.query("SELECT * FROM users1");
    console.log(users.rows);

    res.status(200).json({
      status: 200,
      data: users.rows,
    });
  } catch (err) {
    res.status(500).json({
      status: 500,
      error: err.message,
    });
  }
};

const POST = async (req, res) => {
  try {
    const { name, age, phone, email, password } = req.body;
    await pool.query(
      "insert into users1(name, age, phone, email, password)  values($1,$2,$3,$4,$5)",
      [name, age, phone, email, password]
    );
    res.status(201).json({
      message: "Malumot qo'shildi",
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};


const PUT = async(req,res)=>{
  const {id} = req.params;
  const {name,age,phone,email,password} = req.body 
  
  
  const result = await pool.query("update users1 set name=$1, age=$2,phone=$3,email=$4,password=$5 where id=$6",[name,age,phone,email,password,id])
  

  if(result.rowCount === 0){
    return res.status(404).json({
        status:404,
        message:"User not found"
    })
  }

  res.status(201).json({
    status:201,
    message:"User update succesfull"
  })
}

 
const DELETE = async(req,res)=>{
    const {id} = req.params
    
    await pool.query("delete from users1 where id=$1",[+id])

    res.status(200).json({
        status:200,
        message:"User delete successfully"
    })
}

export default {
  GET,
  POST,
  getById,
  DELETE,
  PUT
};
