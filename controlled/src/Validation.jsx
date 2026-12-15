
// import React, { useState } from 'react'

// const Validation = () => {
//     let [formdata, setFormdata] = useState({
//         name: "",
//         password: "",
//         email: "",
//         mobile: "",
//     })

//     function handlechange(event) {
//         let { name, value } = event.target

//         setFormdata({
//             ...formdata,
//             [name]: value
//         })
//     }

//     function handlesubmit(event) {
//         event.preventDefault()
//         console.log(formdata)

//         setFormdata({
//             name: "",
//             password: "",
//             email: "",
//             mobile: "",
//         })
//     }

//     return (
//         <div>
//             <form onSubmit={handlesubmit}>
//                 <label>Name:</label>
//                 <input name="name" value={formdata.name} onChange={handlechange} type="text" />
//                 <br /><br />

//                 <label>Password:</label>
//                 <input name="password" value={formdata.password} onChange={handlechange} type="password" />
//                 <br /><br />

//                 <label>Email:</label>
//                 <input name="email" value={formdata.email} onChange={handlechange} type="email" />
//                 <br /><br />

//                 <label>Mobile:</label>
//                 <input name="mobile" value={formdata.mobile} onChange={handlechange} type="text" />
//                 <br /><br />

//                 <button type="submit">Submit</button>
//             </form>
//         </div>
//     )
// }

// export default Validation




//8-12-2026



import React, { useState } from 'react'

const Validation = () => {
    let [formdata, setFormdata] = useState({
        name: "",
        password: "",
        email: "",
        mobile: "",
    })

    let [errors, setErrors] = useState({})

    function handlechange(event) {
        let { name, value } = event.target

        setFormdata({
            ...formdata,
            [name]: value
        })
    }

    function validateform() {
        let newErrors = {}

        if (formdata.name.trim() === "") {
            newErrors.name = "Please Enter Your Name"
        }

        if (formdata.password.length < 6) {
            newErrors.password = "Password must be at least 6 characters"
        }

        if (formdata.email === "") {
            newErrors.email = "Please Enter Your Mail ID"
        }

        if (!/^[0-9]{10}$/.test(formdata.mobile)) {
            newErrors.mobile = "Mobile number must be 10 digits"
        }

        setErrors(newErrors)

        return Object.keys(newErrors).length === 0
    }

    function handlesubmit(event) {
        event.preventDefault()

        if (validateform()) {
            alert("Form submitted successfully")
            console.log(formdata)

            setFormdata({
                name: "",
                password: "",
                email: "",
                mobile: "",
            })

            setErrors({})
        }
    }

    return (
        <div>
            <form onSubmit={handlesubmit}>
                <label>Name:</label>
                <input name="name" value={formdata.name} onChange={handlechange} type="text" />
                <p>{errors.name}</p>
                <br />

                <label>Password:</label>
                <input name="password" value={formdata.password} onChange={handlechange} type="password" />
                <p>{errors.password}</p>
                <br />

                <label>Email:</label>
                <input name="email" value={formdata.email} onChange={handlechange} type="email" />
                <p>{errors.email}</p>
                <br />

                <label>Mobile:</label>
                <input name="mobile" value={formdata.mobile} onChange={handlechange} type="text" />
                <p>{errors.mobile}</p>
                <br />

                <button type="submit">Submit</button>
            </form>
        </div>
    )
}

export default Validation
