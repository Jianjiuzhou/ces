let collapse = {
	namespaced:true,
	state: {
		isCollapse : false,
	},
	mutations: {
		isChange(state){
				  state.isCollapse=!state.isCollapse;
		},
	},
	actions: {},
	getters: {},

}
export default collapse;