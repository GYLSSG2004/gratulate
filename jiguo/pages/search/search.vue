<template>
	<view>
		{{key}}
	</view>
</template>

<script> 
export default{
	data(){
		return{
			key:""
		}
	},
	onNavigationBarButtonTap(event){
		if(event.index==0){
			uni.switchTab({
				url:"/pages/home/home"
			})
		}
		else{
			
		}
	},
	onNavigationBarSearchInputChanged(event){
		this.key=event.text.trim();
		
	},
	methods:{
		
	}
}
	
</script>

<style>
	       
</style>
