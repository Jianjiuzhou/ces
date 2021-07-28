import {User} from '@/api/'
let account = {
	namespaced:true,
	state: {
		info:{}
	},
	mutations: {
		setAccount(state,payload){
				  state.info=payload;
		}
	},
	actions: {
		async loadInfo(context,id){
				 
				  let {status,data} = await User.info({id});
				  if(status){
					  context.commit('setAccount',data)
				  }
				  return {status,data}
		},
		async updateInfo(context,payload){
				  let {status,msg} = await User.edit(payload);
				  if(status){
					  context.commit('setAccount',payload)
				  }
				  return {status,msg}
		}
	},
	getters: {},

}
export default account;