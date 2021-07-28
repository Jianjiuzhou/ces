import axios from "axios";

//侧边栏 菜单
let sideMenu = (params) => axios.get('/api/menu/tree',{params});

// 获取子级分类
let subcate = (params) => axios.get('/api/menu/sub', { params });

//添加子菜单
let insert = (data) => axios.post('/api/menu', data);

//编辑
let edit = (data) => axios.put('/api/menu', data);

//删除
let remove = (params) => axios.delete('/api/menu', {params});

//设置子菜单图标
let setIcon = (data) => axios.put('/api/menu/icon', data);

//获取所有图标
let getIcon = (params) => axios.get('/api/admin/icon/list',{params});

export default {
	sideMenu,
	subcate,
	insert,
	edit,
	remove,
	setIcon,
	getIcon,
}