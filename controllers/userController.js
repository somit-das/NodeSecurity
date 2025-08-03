export async function getUserid(req, res){
  res.json({ message: `Welcome User ${req.user.id}` }); // mongodb object_id to check authenticate route
};
