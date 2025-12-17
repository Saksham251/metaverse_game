const axios2 = require("axios");
const BACKEND_URL = "http://localhost:3000";
const WS_URL = "ws://localhost:3001";
jest.setTimeout(30000);
const axios = {
    post: async (...args)=>{
        try{
            const res = await axios2.post(...args);
            return res;
        }
        catch(error){
            return error.response;
        }
    },
    get: async (...args)=>{
        try{
            const res = await axios2.get(...args);
            return res;
        }
        catch(error){
            return error.response;
        }
    },
    delete: async (...args)=>{
        try{
            const res = await axios2.delete(...args);
            return res;
        }
        catch(error){
            return error.response;
        }
    },
    put: async (...args)=>{
        try{
            const res = await axios2.put(...args);
            return res;
        }
        catch(error){
            return error.response;
        }
    }
}

// describe blocks

// describe("Authentication",()=>{
//     // Signup 
//     test("The user is able to signup only once: ",async ()=>{
//         let username = "Saksham" + Math.random();
//         let password = "Saksham@251";
//         const response = await axios.post(`${BACKEND_URL}/api/v1/signup`,{ 
//             username,
//             password,
//             type:"admin"
//         });
//         expect(response.status).toBe(200);

//         const updatedResponse = await axios.post(`${BACKEND_URL}/api/v1/signup`,{
//             username,
//             password,
//             type:"admin"
//         });
//         expect(updatedResponse.status).toBe(400);
//     });


//     test("Signup request fails if the username is empty ",async ()=>{
//         let username = `Saksham@251 - ${Math.random()}`;
//         let password = "Saksham@251";
//         const response = await axios.post(`${BACKEND_URL}/api/v1/signup`,{ 
//             password
//         });
//         expect(response.status).toBe(400);
//     });

//     // Signin
//     test("Signin succeeds if the username and password are correct:",async ()=>{
//         let username = "Saksham" + Math.random();
//         let password = "Saksham@251";

//         await axios.post(`${BACKEND_URL}/api/v1/signup`,{
//             username,
//             password,
//             type: "admin"
//         });

//         const response = await axios.post(`${BACKEND_URL}/api/v1/signin`,{
//             username,
//             password
//         });
//         expect(response.status).toBe(200);
//         expect(response.data.token).toBeDefined();
//     });

//     test("The user is not able to signin if the username and password are incorrect: ",async ()=>{
//         let username = "Saksham" + Math.random();
//         let password = "Saksham@251";
//         await axios.post(`${BACKEND_URL}/api/v1/signup`,{
//             username,
//             password,
//             type: "admin"
//         });
        
//         const response = await axios.post(`${BACKEND_URL}/api/v1/signin`,{
//             username:"WrongUsername",
//             password
//         });
        
//         expect(response.status).toBe(403);
//     });
// });

// describe("User metadata endpoints",()=>{
//     let token = "";
//     let avatarId="";
//     beforeAll(async ()=>{
//         let username = "Saksham" + Math.random();
//         let password = "Saksham@251";
//         await axios.post(`${BACKEND_URL}/api/v1/signup`,{
//             username,
//             password,
//             type:"admin"
//         });
//         const response = await axios.post(`${BACKEND_URL}/api/v1/signin`,{
//             username,password
//         });
//         token = response.data.token; 

//         const avatarReponse = await axios.post(`${BACKEND_URL}/api/v1/admin/avatar`,{
//             "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQm3RFDZM21teuCMFYx_AROjt-AzUwDBROFww&s",
//             "name": "Timmy"
//         },{
//             headers: {
//                 authorization: `Bearer ${token}`
//             }
//         });

//         avatarId = avatarReponse.data.avatarId;
//     });

//     test("User cannot update the metadata with the wrong avatarId: ",async ()=>{
//         const response = await axios.post(`${BACKEND_URL}/api/v1/user/metadata`,{
//             avatarId:"123123"
//         },{
//         headers:{
//             "authorization": `Bearer ${token}`
//         }
//         });
//         expect(response.status).toBe(400);
//     });

//     test("User can update the metadata with the correct avatarId: ",async ()=>{
//         const response = await axios.post(`${BACKEND_URL}/api/v1/user/metadata`,{
//             avatarId
//         },{
//         headers:{
//             "authorization": `Bearer ${token}`
//         }
//         });
//         expect(response.status).toBe(200);
//     });
    
//     test("User cannot update the metadata if auth header is not there: ",async ()=>{
//         const response = await axios.post(`${BACKEND_URL}/api/v1/user/metadata`,{
//             avatarId
//         });
//         expect(response.status).toBe(403);
//     });
// });

// describe("User Avatar information",()=>{
//     let avatarId="";
//     let token="";
//     let userId="";
//     beforeAll(async ()=>{
//         let username = "Saksham" + Math.random();
//         let password = "Saksham@251";
//         const signupResponse = await axios.post(`${BACKEND_URL}/api/v1/signup`,{
//             username,
//             password,
//             type:"admin"
//         });
//         userId = signupResponse.data.userId;
//         console.log(`userId: ${userId}`);
//         const response = await axios.post(`${BACKEND_URL}/api/v1/signin`,{
//             username,
//             password
//         });
//         token = response.data.token;
//         console.log(`token: ${token}`);

//         const avatarReponse = await axios.post(`${BACKEND_URL}/api/v1/admin/avatar`,{
//             "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQm3RFDZM21teuCMFYx_AROjt-AzUwDBROFww&s",
//             "name": "Timmy"
//         },{
//             headers: {
//                 authorization: `Bearer ${token}`
//             }
//         });
//         avatarId = avatarReponse.data.avatarId;
//         console.log(`avatarId: ${avatarId}`);
//     });
//     test("Get back avatar information for a user",async ()=>{
//         console.log("Asking for user with id " + userId)
//         const response = await axios.get(`${BACKEND_URL}/api/v1/user/metadata/bulk?ids=[${userId}]`);
//         console.log("response was " + userId);
//         console.log(JSON.stringify(response.data));
//         expect(response.data.avatars.length).toBe(1);
//         expect(response.data.avatars[0].userId).toBe(userId);
//     });
//     test("Available avatar lists that are recently created",async ()=>{
//         const response = await axios.get(`${BACKEND_URL}/api/v1/avatars`);
//         expect(response.data.avatars.length).not.toBe(0);
//         const currentAvatar = response.data.avatars.find(x=>x.id==avatarId);
//         expect(currentAvatar).toBeDefined();
//     });
// });

// describe("Space Information",()=>{
//     let token;
//     let adminToken;
//     let element1Id;
//     let element2Id;
//     let mapId;
//     let spaceId;
//     let userId;
//     let adminId;

//     beforeAll(async () => {
//     console.log("beforeAll started");

//     let username = "Saksham" + Math.random();
//     let password = "Saksham@251";

//     const adminSignupResponse = await axios.post(`${BACKEND_URL}/api/v1/signup`, {
//         username,
//         password,
//         type:"admin"
//     });

//     adminId = adminSignupResponse.data.userId;

//     const signinResponse = await axios.post(`${BACKEND_URL}/api/v1/signin`, {
//         username,
//         password
//     });
//     adminToken = signinResponse.data.token;

//     const response = await axios.post(`${BACKEND_URL}/api/v1/signup`, {
//         username: username + "_user",
//         password,
//         type:"user"
//     });
//     userId = response.data.userId;

//     const userResponse = await axios.post(`${BACKEND_URL}/api/v1/signin`, {
//         username: username + "_user",
//         password
//     });
//     token = userResponse.data.token;

//     const element1 = await axios.post(`${BACKEND_URL}/api/v1/admin/element`, {
//         imageUrl: "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcRCRca3wAR4zjPPTzeIY9rSwbbqB6bB2hVkoTXN4eerXOIkJTG1GpZ9ZqSGYafQPToWy_JTcmV5RHXsAsWQC3tKnMlH_CsibsSZ5oJtbakq&usqp=CAE",
//         width: 1,
//         height: 1,
//         static: true
//     }, {
//         headers: { authorization: `Bearer ${adminToken}` }
//     });

//     const element2 = await axios.post(`${BACKEND_URL}/api/v1/admin/element`, {
//         imageUrl: "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcRCRca3wAR4zjPPTzeIY9rSwbbqB6bB2hVkoTXN4eerXOIkJTG1GpZ9ZqSGYafQPToWy_JTcmV5RHXsAsWQC3tKnMlH_CsibsSZ5oJtbakq&usqp=CAE",
//         width: 1,
//         height: 1,
//         static: true
//     }, {
//         headers: { authorization: `Bearer ${adminToken}` }
//     });

//     element1Id = element1.data.id;
//     element2Id = element2.data.id;

//     const map = await axios.post(`${BACKEND_URL}/api/v1/admin/map`, {
//         thumbnail: "https://thumbnail.com/a.png",
//         dimensions: "100x200",
//         name: "100 person interview room",
//         defaultElements: [
//             { elementId: element1Id, x: 20, y: 20 },
//             { elementId: element2Id, x: 18, y: 20 },
//             { elementId: element2Id, x: 19, y: 20 }
//         ]
//     }, {
//         headers: { authorization: `Bearer ${adminToken}` }
//     });
//     mapId = map.data.id;
//     console.log("Map created");
//     });

//     test("User is able to create a space",async ()=>{
//         const spaceResponse = await axios.post(`${BACKEND_URL}/api/v1/space`,{
//             "name": "Test",
//             "dimensions": "100x200",
//             "mapId": mapId
//         },{
//             headers:{
//                 authorization:`Bearer ${token}`
//             }
//         });
//         spaceId = spaceResponse.data.spaceId;
//         expect(spaceResponse.status).toBe(200);
//         expect(spaceId).toBeDefined();
//     });

//     test("User Creating Space without mapId (empty space)",async ()=>{
//         const spaceResponse = await axios.post(`${BACKEND_URL}/api/v1/space`,{
//             "name": "Test",
//             "dimensions": "100x200",
//         },{
//             headers:{
//                 authorization:`Bearer ${token}`
//             }
//         });
//         spaceId = spaceResponse.data.spaceId;
//         expect(spaceId).toBeDefined();
//     });

//     test("User not able to create space without dimensions and mapId",async ()=>{
//         const spaceResponse = await axios.post(`${BACKEND_URL}/api/v1/space`,{
//             "name": "Test",
//         },{
//         headers:{
//             authorization:`Bearer ${token}`
//         }
//         });
//         expect(spaceResponse.status).toBe(400);
//     });

//     test("User should not able to delete a space that does not exists",async ()=>{
//         const spaceResponse = await axios.delete(`${BACKEND_URL}/api/v1/space/randomIdDNE`,{
//         headers:{
//             authorization:`Bearer ${token}`
//         }
//         });
//         expect(spaceResponse.status).toBe(400);
//     });

//     test("User is able to delete a space that does exist",async ()=>{
//         const spaceResponse = await axios.post(`${BACKEND_URL}/api/v1/space`,{
//             "name": "Test",
//             "dimensions": "100x200"
//         },{
//         headers:{
//             authorization:`Bearer ${token}`
//         }
//         });
//         const response = await axios.delete(`${BACKEND_URL}/api/v1/space/${spaceResponse.data.spaceId}`, {
//                 headers: {
//                     authorization: `Bearer ${token}`
//                 }
//             }
//         );
//         expect(response.status).toBe(200);
//     });

//     test("User should not be able to delete some other user's spaces",async()=>{
//         const spaceResponse = await axios.post(`${BACKEND_URL}/api/v1/space`,{
//             "name": "Test",
//             "dimensions": "100x200"
//         },{
//             headers:{
//                 authorization:`Bearer ${token}`
//             }
//         }
//         );
//         const deleteResponse = await axios.delete(`${BACKEND_URL}/api/v1/space/${spaceResponse.data.spaceId}`,{
//             headers:{
//                 authorization:`Bearer ${adminToken}`
//             }
//         });
//         expect(deleteResponse.status).toBe(403);
//     });

//     test("Admin initially has no spaces",async ()=>{
//         const response = await axios.get(`${BACKEND_URL}/api/v1/space/all`,{
//             headers:{
//                 authorization: `Bearer ${adminToken}`
//             }
//         });
//         expect(response.data.spaces.length).toBe(0)
//     });
    
//     test("Admin has gets once space after",async ()=>{
//         const spaceResponse = await axios.post(`${BACKEND_URL}/api/v1/space`,{
//             "name": "Test",
//             "dimensions": "100x200"
//         },{
//             headers:{
//                 authorization:`Bearer ${adminToken}`
//             }
//         });
//         console.log(spaceResponse.data);

//         const response = await axios.get(`${BACKEND_URL}/api/v1/space/all`,{
//             headers:{
//                 authorization:`Bearer ${adminToken}`
//             }
//         });
//         const filteredSpace = response.data.spaces.find(x=>x.id==spaceResponse.data.spaceId);
//         expect(response.data.spaces.length).toBe(1);
//         expect(filteredSpace).toBeDefined();
//     });
// });


// describe("Arena Endpoints",()=>{
//     let token;
//     let adminToken;
//     let adminId;
//     let userId;
//     let spaceId;
//     let username = "Saksham"+Math.random();
//     let password = "Saksham@1103";
//     let element1Id;
//     let element2Id;
//     let mapId;
//     beforeAll(async ()=>{
//         try{
//             const adminSignupResponse = await axios.post(`${BACKEND_URL}/api/v1/signup`,{
//                 username,
//                 password,
//                 type:"admin"          
//             });
//             adminId = adminSignupResponse.data.userId;

//             const adminSigninResponse = await axios.post(`${BACKEND_URL}/api/v1/signin`,{
//                 username,
//                 password
//             });
//             adminToken = adminSigninResponse.data.token;

//             const userSignupResponse = await axios.post(`${BACKEND_URL}/api/v1/signup`,{
//                 username:username + "_user",
//                 password,
//                 type:"user"          
//             });
//             userId = userSignupResponse.data.userId;

//             const userSigninResponse = await axios.post(`${BACKEND_URL}/api/v1/signin`,{
//                 username:username + "_user",
//                 password
//             });

//             token = userSigninResponse.data.token;

//             const element1 = await axios.post(`${BACKEND_URL}/api/v1/admin/element`,{
//                 "imageUrl": "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcRCRca3wAR4zjPPTzeIY9rSwbbqB6bB2hVkoTXN4eerXOIkJTG1GpZ9ZqSGYafQPToWy_JTcmV5RHXsAsWQC3tKnMlH_CsibsSZ5oJtbakq&usqp=CAE",
//                 "width": 1,
//                 "height": 1,
//                 "static": true 
//             },{
//                 headers:{
//                     authorization:`Bearer ${adminToken}`
//                 }
//             });
//             const element2 = await axios.post(`${BACKEND_URL}/api/v1/admin/element`,{
//                 "imageUrl": "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcRCRca3wAR4zjPPTzeIY9rSwbbqB6bB2hVkoTXN4eerXOIkJTG1GpZ9ZqSGYafQPToWy_JTcmV5RHXsAsWQC3tKnMlH_CsibsSZ5oJtbakq&usqp=CAE",
//                 "width": 1,
//                 "height": 1,
//                 "static": true 
//             },{
//                 headers:{
//                     authorization:`Bearer ${adminToken}`
//                 }
//             });
        
//             element1Id = element1.data.id;
//             element2Id = element2.data.id;

//             const mapResponse = await axios.post(`${BACKEND_URL}/api/v1/admin/map`,{
//                 "thumbnail": "https://thumbnail.com/a.png",
//                 "dimensions": "100x200",
//                 "name": "100 person interview room",
//                 "defaultElements": [
//                 {
//                     elementId: element1Id,
//                     x: 2,
//                     y: 3
//                 }, {
//                     elementId: element2Id,
//                     x: 5,
//                     y: 6
//                 }, {
//                     elementId: element1Id,
//                     x: 6,
//                     y: 20
//                 }
//             ]
//             },{
//                 headers:{
//                     authorization:`Bearer ${adminToken}`
//                 }
//             });
//             mapId = mapResponse.data.id;
//             const spaceResponse = await axios.post(`${BACKEND_URL}/api/v1/space`,{
//                 "name": "Test",
//                 "dimensions": "200x100",
//                 "mapId": mapId
//             },{
//                 headers:{
//                     authorization:`Bearer ${token}`
//                 }
//             });
//             spaceId = spaceResponse.data.spaceId;
//         }
//         catch(err){
//             console.error("beforeAll failed:", err.response?.data || err);
//             throw err;
//         }
//     });

//     test("Incorrect spaceId returns a 400 error",async ()=>{
//         const res = await axios.get(`${BACKEND_URL}/api/v1/space/123kasdk01`, {
//             headers: { authorization: `Bearer ${token}` }
//         });
//         expect(res.status).toBe(400);
//     });

//     test("Correct spaceId returns all the elements",async ()=>{
//         const spaceResponse = await axios.get(`${BACKEND_URL}/api/v1/space/${spaceId}`,{
//             headers:{
//                 authorization:`Bearer ${token}`
//             }
//         });
//         expect(spaceResponse.data.dimensions).toBe("200x100");
//         expect(spaceResponse.data.elements.length).toBe(3);
//     });

//     test("Adding an element fails if elements dimensions lies outside the range",async ()=>{
//        const newResponse = await axios.post(`${BACKEND_URL}/api/v1/space/element`, {
//             "elementId": element1Id,
//             "spaceId": spaceId,
//             "x": 10000,
//             "y": 210000
//         }, {
//             headers: {
//                 "authorization": `Bearer ${token}`
//             }
//         });
//         expect(newResponse.status).toBe(400)
//     });

//     test("Adding an element",async ()=>{
//         const before = await axios.get(`${BACKEND_URL}/api/v1/space/${spaceId}`,{ 
//             headers:{     
//                 authorization:`Bearer ${token}` 
//             } 
//         }
//         );
//         let initialLength = before.data.elements.length;
//         await axios.post(`${BACKEND_URL}/api/v1/space/element`,{
//             "elementId": element1Id,
//             "spaceId": spaceId,
//             "x": 50,
//             "y": 20
//         },{
//             headers:{
//                 authorization:`Bearer ${token}`
//             }
//         });
//         const after = await axios.get(`${BACKEND_URL}/api/v1/space/${spaceId}`,{
//             headers:{
//                 authorization:`Bearer ${token}`
//             }
//         });
//         expect(after.data.elements.length).toBe(initialLength+1);
//     });

//     test("Delete an element",async ()=>{
//         const before = await axios.get(`${BACKEND_URL}/api/v1/space/${spaceId}`,
//             { headers:{ 
//                 authorization:`Bearer ${token}` 
//             } }
//         );
//         const initialLength = before.data.elements.length;
//         console.log(initialLength);
//         const elementIdToDelete = before.data.elements[0].id;

//         await axios.delete(`${BACKEND_URL}/api/v1/space/element`, {
//             data: {
//                 id: elementIdToDelete
//             },
//             headers: {
//                 authorization: `Bearer ${token}`
//             }
//         });

//         const after = await axios.get(`${BACKEND_URL}/api/v1/space/${spaceId}`,
//             { headers:{ 
//                 authorization:`Bearer ${token}` 
//             } 
//         }
//         );
//         expect(after.data.elements.length).toBe(initialLength-1);
//     });
// });

// describe("Admin Endpoints",()=>{
//     let token;
//     let adminToken;
//     let adminId;
//     let userId;
//     beforeAll(async ()=>{ 
//         let username = "Saksham" + Math.random();
//         let password = "Saksham@251";
//         const adminSignupResponse = await axios.post(`${BACKEND_URL}/api/v1/signup`,{
//             username,
//             password,
//             type:"admin"          
//         });
//         adminId = adminSignupResponse.data.userId;

//         const adminSigninResponse = await axios.post(`${BACKEND_URL}/api/v1/signin`,{
//             username,
//             password
//         });
//         adminToken = adminSigninResponse.data.token;

//         const userSignupResponse = await axios.post(`${BACKEND_URL}/api/v1/signup`,{
//             username:username + "_user",
//             password,
//             type:"user"          
//         });
//         userId = userSignupResponse.data.userId;

//         const userSigninResponse = await axios.post(`${BACKEND_URL}/api/v1/signin`,{
//             username:username + "_user",
//             password,
//             type:"user"
//         });
//         token = userSigninResponse.data.token;
//     });

//     test("User is not able to hit the admin endpoint",async ()=>{
//         const elementResponse = await axios.post(`${BACKEND_URL}/api/v1/admin/element`,{
//             "imageUrl": "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcRCRca3wAR4zjPPTzeIY9rSwbbqB6bB2hVkoTXN4eerXOIkJTG1GpZ9ZqSGYafQPToWy_JTcmV5RHXsAsWQC3tKnMlH_CsibsSZ5oJtbakq&usqp=CAE",
//             "width": 1,
//             "height": 1,
//             "static": true 
//         },{
//             headers:{
//                 authorization:`Bearer ${token}`
//             }
//         },);

//         const updatedResponse = await axios.put(`${BACKEND_URL}/api/v1/admin/element/123`,{
//             "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5El5F7QtBVHhSpkQMSzPSDoiQWl3Q7fRG3w&s",
//         },{
//             headers:{
//                 authorization:`Bearer ${token}`
//             }
//         });


//         const mapResponse = await axios.post(`${BACKEND_URL}/api/v1/admin/map`,{
//             "thumbnail": "https://thumbnail.com/a.png",
//             "dimensions": "100x200",
//             "name": "100 person interview room",
//             "defaultElements": []
//         },{
//             headers:{
//                 authorization:`Bearer ${token}`
//             }
//         });

//         const avatarResponse = await axios.post(`${BACKEND_URL}/api/v1/admin/avatar`,{
//             "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQm3RFDZM21teuCMFYx_AROjt-AzUwDBROFww&s",
//             "name": "Timmy"
//         },{
//             headers:{
//                 authorization:`Bearer ${token}`
//             }
//         },); 

//         expect(elementResponse.status).toBe(403);
//         expect(updatedResponse.status).toBe(403);
//         expect(mapResponse.status).toBe(403);
//         expect(avatarResponse.status).toBe(403);
//     });

//     test("Admin is able to hit the admin endpoint",async ()=>{
//         const elementResponse = await axios.post(`${BACKEND_URL}/api/v1/admin/element`,{
//             "imageUrl": "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcRCRca3wAR4zjPPTzeIY9rSwbbqB6bB2hVkoTXN4eerXOIkJTG1GpZ9ZqSGYafQPToWy_JTcmV5RHXsAsWQC3tKnMlH_CsibsSZ5oJtbakq&usqp=CAE",
//             "width": 1,
//             "height": 1,
//             "static": true 
//         },{
//             headers:{
//                 authorization:`Bearer ${adminToken}`
//             }
//         });

//         const mapResponse = await axios.post(`${BACKEND_URL}/api/v1/admin/map`,{
//             "thumbnail": "https://thumbnail.com/a.png",
//             "dimensions": "100x200",
//             "name": "100 person interview room",
//             "defaultElements": []
//         },{
//             headers:{
//                 authorization:`Bearer ${adminToken}`
//             }
//         },);

//         const avatarResponse = await axios.post(`${BACKEND_URL}/api/v1/admin/avatar`,{
//             "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQm3RFDZM21teuCMFYx_AROjt-AzUwDBROFww&s",
//             "name": "Timmy"
//         },{
//             headers:{
//                 authorization:`Bearer ${adminToken}`
//             }
//         }); 

//         expect(elementResponse.status).toBe(200);
//         expect(mapResponse.status).toBe(200);
//         expect(avatarResponse.status).toBe(200);    
//     });

//     test("Admin is able to update the imageUrl of an element",async ()=>{
//         const elementResponse = await axios.post(`${BACKEND_URL}/api/v1/admin/element`,{
//             "imageUrl": "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcRCRca3wAR4zjPPTzeIY9rSwbbqB6bB2hVkoTXN4eerXOIkJTG1GpZ9ZqSGYafQPToWy_JTcmV5RHXsAsWQC3tKnMlH_CsibsSZ5oJtbakq&usqp=CAE",
//             "width": 1,
//             "height": 1,
//             "static": true 
//         },{
//             headers:{
//                 authorization:`Bearer ${adminToken}`
//             }
//         });

//         const updatedResponse = await axios.put(`${BACKEND_URL}/api/v1/admin/element/${elementResponse.data.id}`,{
//             "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5El5F7QtBVHhSpkQMSzPSDoiQWl3Q7fRG3w&s",
//         },{
//             headers:{
//                 authorization:`Bearer ${adminToken}`
//             }
//         });
//         expect(updatedResponse.status).toBe(200);
//     });
// });


// Flow:

// Admin joins

// Admin gets space-joined

// User joins

// User gets space-joined

// Admin gets user-joined


describe("WebSocket Endpoints",()=>{
    let userId;
    let adminId;
    let token;
    let adminToken;
    let element1Id;
    let element2Id;
    let mapId;
    let spaceId;
    let ws1Messages=[];
    let ws2Messages=[];
    let userX;
    let userY;
    let adminX;
    let adminY;

    function waitForAndPopLatestMessage(messageArray){
        return new Promise(resolve=>{
            if(messageArray.length>0){
                resolve(messageArray.shift());
            }
            else{
                let interval = setInterval(()=>{
                    if(messageArray.length>0){
                        resolve(messageArray.shift());
                        clearInterval(interval);
                    }
                },100);
            }
        });
    }

    async function setupHttp(){
        let username = "Saksham"+Math.random();
        let password = 123456;

        const adminSignupResponse = await axios.post(`${BACKEND_URL}/api/v1/signup`,{
            username,
            password,
            type:"admin"
        });
        adminId = adminSignupResponse.data.userId;

        const adminSigninResponse = await axios.post(`${BACKEND_URL}/api/v1/signin`,{
            username,
            password
        });
        adminToken = adminSigninResponse.data.token;

        const userSignupResponse = await axios.post(`${BACKEND_URL}/api/v1/signup`,{
            username:username+"_user",
            password,
            type:"user"
        });
        userId = userSignupResponse.data.userId;

        const userSigninResponse = await axios.post(`${BACKEND_URL}/api/v1/signin`,{
            username,
            password
        });
        token = userSigninResponse.data.token;
        
        const element1 = await axios.post(`${BACKEND_URL}/api/v1/admin/element`,{
            "imageUrl": "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcRCRca3wAR4zjPPTzeIY9rSwbbqB6bB2hVkoTXN4eerXOIkJTG1GpZ9ZqSGYafQPToWy_JTcmV5RHXsAsWQC3tKnMlH_CsibsSZ5oJtbakq&usqp=CAE",
            "width": 1,
            "height": 1,
            "static": true 
        },{
            headers:{
                "authorization":`Bearer ${adminToken}`
            }
        });

        const element2 = await axios.post(`${BACKEND_URL}/api/v1/admin/element`,{
            "imageUrl": "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcRCRca3wAR4zjPPTzeIY9rSwbbqB6bB2hVkoTXN4eerXOIkJTG1GpZ9ZqSGYafQPToWy_JTcmV5RHXsAsWQC3tKnMlH_CsibsSZ5oJtbakq&usqp=CAE",
            "width": 1,
            "height": 1,
            "static": true 
        },{
            headers:{
                "authorization":`Bearer ${adminToken}`
            }
        });
        element1Id = element1.data.id;
        element2Id = element2.data.id;

        const mapResponse = await axios.post(`${BACKEND_URL}/api/v1/admin/map`,{
            "thumbnail": "https://thumbnail.com/a.png",
            "dimensions": "100x200",
            "name": "100 person interview room",
            "defaultElements": [
                {
                    elementId: element1Id,
                    x: 20,
                    y: 20
                },  
                {
                    elementId: element2Id,
                    x: 18,
                    y: 25
                },
                 {
                    elementId: element1Id,
                    x: 13,
                    y: 40
                }
            ]
        },{
            headers:{
                "authorization":`Bearer ${adminToken}`
            }
        });
        mapId = mapResponse.data.mapId;

        const spaceResponse = await axios.post(`${BACKEND_URL}/api/v1/space`,{
            "name": "Test",
            "dimensions": "100x200",
            "mapId": mapId
        },{
            headers:{
                "authorization":`Bearer ${token}`
            }
        });
        spaceId = spaceResponse.data.spaceId;
    }

    async function setupWs(){
        const ws1 = new WebSocket(WS_URL);
        await new Promise(resolve=>{
            ws1.onopen = resolve;
        });
        // on receiving the message from websocket server to the client (ws1)
        ws1.onmessage = (event=>{
            console.log(event.data);
            ws1Messages.push(JSON.parse(event.data));
        });
        
        const ws2 = new WebSocket(WS_URL);
        await new Promise(resolve=>{
            ws2.onopen = resolve;
        });

        ws2.onmessage = (event=>{
            console.log(event.data)
            ws2Messages.push(JSON.parse(event.data));
        });
    }

    beforeAll(async ()=>{
        await setupHttp();
        await setupWs();
    });

    test("Get back acknowledgement for joining the space",async ()=>{
        // ws1 websocket server ko JOIN message bhejta
        ws1.send(JSON.stringify({
            "type": "join",
            "payload": {
                "spaceId": spaceId,
                "token": adminToken
            }
        }));
        // ws2 websocket server ko JOIN message bhejta
        ws2.send(JSON.stringify({
            "type": "join",
            "payload": {
                "spaceId":spaceId,
                "token":token
            }
        }));

        // websocket server ws1,ws2 ko acknowledgement message kar dega 
        // {
        // "type": "space-joined",
        // "payload": {
        //     "spawn": {
        //         "x": 2,
        //         "y": 3
        //     },
        //     "users": [{
        //         "id": 1,
        //         }]
        //     }
        // }



        const message1 = await waitForAndPopLatestMessage(ws1Messages);
        const message2 = await waitForAndPopLatestMessage(ws2Messages);
        const message3 = await waitForAndPopLatestMessage(ws1Messages);

        expect(message1.type).toBe("space-joined");
        expect(message2.type).toBe("space-joined");

        expect(message1.payload.users.length).toBe(0);
        expect(message2.payload.users.length).toBe(1);
        expect(message3.type).toBe("user-joined");
        expect(message3.payload.x).toBe(message2.payload.spawn.x);
        expect(message3.payload.y).toBe(message2.payload.spawn.y);
        expect(message3.payload.userId).toBe(userId);

        adminX = message1.payload.spawn.x;
        adminY = message1.payload.spawn.y;

        userX = message2.payload.spawn.x;
        userY = message2.payload.spawn.y;
    });

    test("User should not be able to move across the boundry of the wall",async ()=>{

        ws1.send(JSON.stringify({
            "type": "move",
            "payload": {
                "x": 100000000,
                "y": 300000
            }
            }
        ));
        const message = await waitForAndPopLatestMessage(ws1Messages);


        expect(message.type).toBe("movement-rejected");
        expect(message.payload.x).toBe(adminX);
        expect(message.payload.y).toBe(adminY);
    });

    test("User should not be able to move two blocks at the same time",async ()=>{
        ws1.send(JSON.stringify({
            "type": "move",
            "payload": {
                "x": adminX+2,
                "y": 300000
            }
            }
        ));
        const message = await waitForAndPopLatestMessage(ws1Messages);

        expect(message.type).toBe("movement-rejected");
        expect(message.payload.x).toBe(adminX);
        expect(message.payload.y).toBe(adminY);
    });

    test("Correct movement should be broadcasted to the other sockets in the room",async ()=>{
        ws1.send(JSON.stringify({
            "type": "move",
            "payload": {
                "x": adminX+1,
                "y": adminY,
                userId:adminId
            }
            }
        ));
        const message = await waitForAndPopLatestMessage(ws1Messages);

        expect(message.type).toBe("movement");
        expect(message.payload.x).toBe(adminX+1);
        expect(message.payload.y).toBe(adminY);
    });

    test("If a user leaves, the other user receives a leave event",async ()=>{
        ws1.close();

        const message = await waitForAndPopLatestMessage(ws2Messages);

        expect(message.type).toBe("user-left");
        expect(message.payload.userId).toBe(adminId);
    });

});