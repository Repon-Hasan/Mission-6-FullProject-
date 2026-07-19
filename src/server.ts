
import app from "./app";

// const PORT = 5000;

// // Start server
// app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

const bootstrap=()=>{
    try {
       app.listen(process.env.PORT || 5000,()=>{
        console.log(`Server is Running Port on http://localhost:${process.env.PORT || 5000}`)
       });   
    } catch (error) {
        console.error('Failed to start Server:',error)
    }
}
bootstrap()