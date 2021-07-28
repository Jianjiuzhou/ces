import axios from "axios";

//获得省
let province = (params) =>axios.get("/api/pcct/province",{params});

//获得市
let city = (params) =>axios.get("/api/pcct/city",{params});

//获得县
let county = (params) =>axios.get("/api/pcct/county",{params});

//获得街道
let town = (params) =>axios.get("/api/pcct/town",{params});

export default{
	province,
	city,
	county,
	town,
}