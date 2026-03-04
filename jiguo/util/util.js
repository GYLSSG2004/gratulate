export function get(options){
	return new Promise((res,rej)=>{
		uni.request({
			...options,
			success(ret){
				res(ret.data);
			},
			fail(err){
				rej(err);
			}
		})
	});
};
export function post(url,data){
	return new Promise((res,rej)=>{
		uni.request({
			url:url,
			data:data,
			method:"POST",
			header:{"Content-Type":"application/x-www-form-urlencoded;charset=UTF-8"},
			success(ret){
				res(ret.data);
			},
			fail(err){
				rej(err);
			}
		})
	});
};
