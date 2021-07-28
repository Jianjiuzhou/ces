import axios from 'axios';

//列表
let list = (params) => axios.get('/api/admin/list', { params });

//用户资料
let info = (params) => axios.get('/api/admin', { params });

//删除
let remove = (params) => axios.delete('/api/admin', { params });

//编辑
let edit = (data) => axios.put('/api/admin', data);
export default {
	list,
	info,
	remove,
	edit,
}
