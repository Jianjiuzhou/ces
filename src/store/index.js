import Vue from 'vue'
import Vuex from 'vuex'

import createPersistedState from "vuex-persistedstate";

import collapse from './modules/collapse.js'
import account from './modules/account.js'
Vue.use(Vuex)

export default new Vuex.Store({
  state: {
	  // isCollapse : false,
	  // account:{}
  },
  mutations: {
	  // isChange(state){
		 //  state.isCollapse=!state.isCollapse;
	  // },
	  // setAccount(state,payload){
		 //  state.account=payload;
	  // }
	  
  },
  actions: {
	  // async loadInfo(context,id){
		 
		 //  let {status,data} = await Admin.info({id});
		 //  if(status){
			//   context.commit('setAccount',data)
		 //  }
		 //  return {status,data}
	  // },
	  // async updateInfo(context,payload){
		 //  let {status,msg} = await Admin.edit(payload);
		 //  if(status){
			//   context.commit('setAccount',payload)
		 //  }
		 //  return {status,msg}
	  // }
	  
  },
 modules: {
	  collapse,
	  account
  },
  plugins: [createPersistedState()],
})
