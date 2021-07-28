import axios from 'axios';

// 列表
let list = (params) => axios.get('/api/admin/order/list', { params });


export default {
	list,
}