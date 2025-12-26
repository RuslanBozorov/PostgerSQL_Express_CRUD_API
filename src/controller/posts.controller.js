import pool from "../db/config.js";

const GET_POSTS = async (req, res) => {
  const id = Number(req.params.id);

  const { rows } = await pool.query(
    `SELECT 
       users1.name,
       posts1.title,
       posts1.describtion
     FROM posts1
     JOIN users1 ON posts1.userid = users1.id
     WHERE users1.id = $1`,
    [id]
  );

  res.status(200).json(rows);
};

const POST = async (req, res) => {
  const { title, describtion, userid } = req.body;
  await pool.query(
    "insert into posts1(title,describtion,userid) values($1,$2,$3)",
    [title, describtion, userid]
  );

  res.status(201).json({
    message: "Malumot Qo'shildi",
  });
};


const PUT = async(req,res)=>{
    const {id} = req.params
    const {title,describtion} = req.body

    const result = await pool.query(
        "update posts1 set title=$1,describtion=$2 where id=$3",
        [title,describtion,+id]
    )

    if(result.rowCount === 0){
        return res.status(404).json({
            status:404,
            message:"Posts not found"
        })
    }

    res.status(201).json({
        status:201,
        message:"Posts update succesfull"
    })
}


const DELETE = async(req,res)=>{
    const {id} = req.params

    await pool.query(
        "delete from posts1 where id=$1",[+id]
    )

    res.status(200).json({
        status:200,
        message:"Posts delete successfully"
    })
}

export default {
  GET_POSTS,
  POST,
  PUT,
  DELETE
};
