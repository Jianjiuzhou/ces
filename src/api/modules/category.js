import axios from 'axios';

// 获取子级分类
let subcate = (params) => axios.get('/api/category/sub', { params });

// 获取所有分类
let list = (params) => axios.get('/api/category/all', { params });

// 添加分类
let insert = (data) => axios.post('/api/category', data);

// 删除分类
let remove = (params) => axios.delete('/api/category', { params });

// 编辑分类
let edit = (data) => axios.put('/api/category', data);

export default {
	subcate,
	list,
	insert,
	remove,
	edit,
}
