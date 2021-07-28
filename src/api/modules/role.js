import axios from "axios"

//列表
let list=(params)=>axios.get('/api/role/list',{params})

//编辑
let update =(data)=>axios.put('/api/role',data);

//添加
let insert =(data) => axios.post('/api/role',data)

//删除 
let remove =(params) => axios.delete('/api/role',{params})

//根据角色id权限菜单设置
let site = (params) =>axios.get("/api/role/config",{params})

//根据角色id删除菜单
let removeSite = (params) =>axios.delete("/api/role/menu",{params}); 

//根据角色id添加菜单
let addSite = (data) =>axios.post("/api/role/menu",data);

export default{
	list,
	update,
	insert,
	remove,
	site,
	removeSite,
	addSite
}