import React, { useState } from 'react';

export default function ContactForm() {
    const [data, setData] = useState({
        name: "",
        phone: "",
        email: "",
        password: "",
        msg: ""
    });

    var handleSubmit = (event) => {
        event.preventDefault();
        console.log("content", data);
        alert("Form submitted successfully!");
    }

    var handleChange = (event) => {
        event.preventDefault();
        let key=event.target.name;
        let value=event.target.value;

        setData((prevData)=>{
            return{
                ...prevData,
                [key]:value
            }
        });
    };
    return(
        <div>
            <h1>Contact Form</h1>
            <form>
                <label htmlFor="name">Name</label>
                <input type="text" name="name" id="name"  placeholder="Enter your Name" value={data.name} onChange={handleChange} required/>
                <label htmlFor="phone">Phone</label>
                <input type="text" name="phone" id="phone"  placeholder="Enter your Phone" value={data.phone} onChange={handleChange} required/>
                <label htmlFor="email">Email</label>
                <input type="email" name="email" id="email"  placeholder="Enter your Email" value={data.email} onChange={handleChange} required/>
                <label htmlFor="password">Password</label>
                <input type="password" name="password" id="password"  placeholder="Enter your Password" value={data.password} onChange={handleChange} required/>
                <label htmlFor="msg">Message</label>
                <textarea name="msg" id="msg"  placeholder="Enter your Message" value={data.msg} onChange={handleChange} required></textarea>
                <button type="submit" onClick={handleSubmit}>Submit</button>
            </form>
        </div>
    )
}