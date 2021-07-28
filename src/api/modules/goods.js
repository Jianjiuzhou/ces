import axios from 'axios';

// 列表
let list = (params) => axios.get('/api/admin/goods/list', { params });

// 详情
let detail = (params) => axios.get('/api/admin/goods', { params });

//删除
let remove = (params) => axios.delete('/api/admin/goods', { params });

//发布商品
let publish = (data) => axios.post('/api/admin/goods', data);

//编辑商品
let edit = (data) =>axios.put('/api/admin/goods',data);

export default {
	list,
	detail,
	remove,
	publish,
	edit,
}
