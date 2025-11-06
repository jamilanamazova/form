import { useRef, useState } from "react";
import emailjs from '@emailjs/browser';

export default function Form({ list, setList }) {
    const [userInfo, setUserInfo] = useState({
        firstName: "",
        lastName: "",
        email: "",
        company: "",
        message: ""
    })

    const [error, setError] = useState(false);
    const form = useRef(null)

    const formSubmit = (e) => {
        e.preventDefault();
        setError(false)
        const foundEmail = list.find(x => x.email === userInfo.email);
        if (!foundEmail) {

            emailjs.sendForm("service_ox4oi9z", "template_q7xasmx", form.current, "uYd3WYVPMQu9i3V7u")



            setList([...list, userInfo]);
            setUserInfo(
                {
                    firstName: "",
                    lastName: "",
                    email: "",
                    company: "",
                    message: ""
                }
            )
        } else {
            setError(true)
        }
    }

    const inputHandler = (e) => {
        const { name, value } = e.target
        setUserInfo({
            ...userInfo,
            [name]: value
        })
    }
    return (
        <form onSubmit={formSubmit} action="#" className="mx-auto  max-w-xl" ref={form}>
            <div className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
                <div>
                    <label htmlFor="first-name" className="block text-sm/6 font-semibold text-gray-900">
                        First name
                    </label>
                    <div className="mt-2.5">
                        <input
                            id="first-name"
                            name="firstName"
                            type="text"
                            onChange={inputHandler}
                            value={userInfo.firstName}
                            autoComplete="given-name"
                            className="block w-full rounded-md bg-white px-3.5 py-2 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600"
                        />
                    </div>
                </div>
                <div>
                    <label htmlFor="last-name" className="block text-sm/6 font-semibold text-gray-900">
                        Last name
                    </label>
                    <div className="mt-2.5">
                        <input
                            id="last-name"
                            name="lastName"
                            type="text"
                            onChange={inputHandler}
                            value={userInfo.lastName}
                            autoComplete="family-name"
                            className="block w-full rounded-md bg-white px-3.5 py-2 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600"
                        />
                    </div>
                </div>
                <div className="sm:col-span-2">
                    <label htmlFor="company" className="block text-sm/6 font-semibold text-gray-900">
                        Company
                    </label>
                    <div className="mt-2.5">
                        <input
                            id="company"
                            name="company"
                            type="text"
                            onChange={inputHandler}
                            value={userInfo.company}
                            autoComplete="organization"
                            className="block w-full rounded-md bg-white px-3.5 py-2 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600"
                        />
                    </div>
                </div>
                <div className="sm:col-span-2">
                    <label htmlFor="email" className="block text-sm/6 font-semibold text-gray-900">
                        Email
                    </label>
                    <div className="mt-2.5">
                        <input
                            id="email"
                            name="email"
                            type="email"
                            onChange={inputHandler}
                            value={userInfo.email}
                            autoComplete="email"
                            required
                            className="block w-full rounded-md bg-white px-3.5 py-2 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600"
                        />
                        {error && <span className="text-[red]">Bu email artiq qeydiyyatda var</span>}
                    </div>
                </div>
                <div className="sm:col-span-2">
                    <label htmlFor="message" className="block text-sm/6 font-semibold text-gray-900">
                        Message
                    </label>
                    <div className="mt-2.5">
                        <textarea
                            id="message"
                            name="message"
                            rows={4}
                            onChange={inputHandler}
                            value={userInfo.message}
                            className="block w-full rounded-md bg-white px-3.5 py-2 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600"
                            defaultValue={''}
                        />
                    </div>
                </div>

            </div>
            <div className="mt-10">
                <button
                    type="submit"
                    className="block w-full rounded-md bg-indigo-600 px-3.5 py-2.5 text-center text-sm font-semibold text-white shadow-xs hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                >
                    Let's talk
                </button>
            </div>
        </form>
    )
}
