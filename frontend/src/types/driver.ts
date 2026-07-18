export interface Driver {

id:string;

phone:string;

licenseNumber:string;

status:
"AVAILABLE" |
"ON_TRIP" |
"BUSY" |
"OFF_DUTY";


user:{
 fullName:string;
 email:string;
};


vehicle?:{
 make:string;
 model:string;
 plateNumber:string;
}

}