import { useEffect, useRef, useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import { v4 as uuidv4 } from "uuid";

const Main = () => {
  const [form, setform] = useState({ site: "", username: "", password: "" });
  const [passwordArray, setArray] = useState([]);

  const getPasswords = async () => {
    let req = await fetch("http://localhost:3000/");
    let passwords = await req.json();
    setArray(passwords);
  };

  useEffect(() => {
    getPasswords();

    // let passwords = localStorage.getItem("passwords");
    // if (passwords) {
    //   setArray(JSON.parse(passwords));
    // }
  }, []);

  const ref = useRef();
  const passRef = useRef();

  const changeEye = () => {
    if (ref.current.src.includes("eye.png")) {
      ref.current.src = "eyecross.png";
      passRef.current.type = "text";
    } else {
      ref.current.src = "eye.png";
      passRef.current.type = "password";
    }
  };

  const changeHandler = (e) => {
    setform({ ...form, [e.target.name]: e.target.value });
  };

  const savePassword = async () => {
    if (form.site.length > 5 && form.username.length > 4 && form.password.length > 4) {
      const newPassword = { ...form, id: form.id || uuidv4() };

      if (form.id) {
        await fetch("http://localhost:3000/", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(newPassword),
        });
      } else {
        await fetch("http://localhost:3000/", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(newPassword),
        });
      }

      await getPasswords();
      setform({ site: "", username: "", password: "" });

      // setArray([...passwordArray, { ...form, id: uuidv4() }]);
      // localStorage.setItem(
      //   "passwords",
      //   JSON.stringify([...passwordArray, { ...form }]),
      // );
      // setform({ site: "", username: "", password: "" });
    } else {
      toast("Error!! Password not saved", {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
      });
    }
  };

  const savePass = (text) => {
    toast("Copied!!", {
      position: "top-right",
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "dark",
    });
    navigator.clipboard.writeText(text);
  };

  const deletePassword = async (id) => {
    await fetch("http://localhost:3000/", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    await getPasswords();

    // setArray(passwordArray.filter((item) => item.id !== id));
    // localStorage.setItem(
    //   "passwords",
    //   JSON.stringify(passwordArray.filter((item) => item.id !== id)),
    // );
  };

  const editPassword = (id) => {
    setform({ ...passwordArray.filter((i) => i.id === id)[0], id: id });
    setArray(passwordArray.filter((item) => item.id !== id));
  };

  return (
    <>
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"
      />

      <div className="parent mx-auto flex flex-col items-center gap-4 sm:gap-5 px-4 sm:px-6 py-6 sm:py-10">
        <div className="headings flex flex-col gap-2 sm:gap-3 items-center text-center">
          <h1 className="font-bold text-blue-800 text-2xl sm:text-3xl">
            Password Manager
          </h1>
          <p className="text-gray-600 font-medium text-sm sm:text-lg">
            Your Own Password Manager To Store All Your Passwords
          </p>
        </div>
        <div className="inputs w-full max-w-[60vw]">
          <input
            onChange={changeHandler}
            value={form.site}
            name="site"
            className="w-full py-1 px-4 sm:px-8 rounded-full border-2 border-gray-400"
            type="text"
            placeholder="Enter Url of Website"
          />
        </div>
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-5 relative w-full max-w-[60vw]">
          <input
            onChange={changeHandler}
            name="username"
            value={form.username}
            className="w-full sm:w-2/3 py-1 px-4 sm:px-8 rounded-full border-2 border-gray-400"
            type="text"
            placeholder="Enter Username"
          />
          <div className="relative w-full sm:w-auto">
            <input
              onChange={changeHandler}
              name="password"
              value={form.password}
              className="w-full sm:w-56 py-1 px-4 sm:px-8 rounded-full border-2 border-gray-400"
              type="password"
              placeholder="Enter Password"
              ref={passRef}
            />
            <span onClick={changeEye} className="absolute right-3 top-1 cursor-pointer">
              <img
                ref={ref}
                className="w-7"
                src="eye.png"
                alt=""
              />
            </span>
          </div>
        </div>
        <button
          onClick={savePassword}
          className="bg-green-400 min-w-fit rounded-full px-5 py-1 text-xl flex items-center gap-2 justify-center cursor-pointer"
        >
          <lord-icon
            src="https://cdn.lordicon.com/jgnvfzqg.json"
            trigger="hover"
          ></lord-icon>
          Save
        </button>
        <div className="tabledata w-full max-w-[60vw] overflow-x-auto">
          <h2 className="font-bold text-xl sm:text-2xl text-center">
            Your Saved Passwords
          </h2>
          {passwordArray.length === 0 && (
            <div className="text-base sm:text-lg text-green-600 text-center my-5">
              No Password to Show Please Add Passwords
            </div>
          )}
          {passwordArray.length != 0 && (
            <table className="table-fixed w-full text-center overflow-hidden rounded-md">
              <thead className="font-bold text-lg bg-linear-to-r overflow-hidden rounded-md from-green-400 to-blue-500 text-white">
                <tr>
                  <th className="py-2">Site</th>
                  <th className="py-2">Username</th>
                  <th className="py-2">Password</th>
                  <th className="py-2">Action</th>
                </tr>
              </thead>
              <tbody>
                {passwordArray.map((i, index) => {
                  return (
                    <tr key={index}>
                      <td className="py-2">
                        <div className="flex justify-center items-center gap-3">
                          <a href={i.site} target="_blank">
                            {i.site}
                          </a>
                          <lord-icon
                            style={{
                              width: "25px",
                              height: "25px",
                              paddingTop: "3px",
                              cursor: "pointer",
                            }}
                            src="https://cdn.lordicon.com/iykgtsbt.json"
                            trigger="hover"
                            onClick={() => {
                              savePass(i.site);
                            }}
                          ></lord-icon>
                        </div>
                      </td>
                      <td className="py-2">
                        <div className="flex justify-center items-center gap-3">
                          {i.username}
                          <lord-icon
                            style={{
                              width: "25px",
                              height: "25px",
                              paddingTop: "3px",
                              cursor: "pointer",
                            }}
                            src="https://cdn.lordicon.com/iykgtsbt.json"
                            trigger="hover"
                            onClick={() => {
                              savePass(i.username);
                            }}
                          ></lord-icon>
                        </div>
                      </td>
                      <td className="py-2" type="password">
                        <div className="flex justify-center items-center gap-3">
                          {i.password}
                          <lord-icon
                            style={{
                              width: "25px",
                              height: "25px",
                              paddingTop: "3px",
                              cursor: "pointer",
                            }}
                            src="https://cdn.lordicon.com/iykgtsbt.json"
                            trigger="hover"
                            onClick={() => {
                              savePass(i.password);
                            }}
                          ></lord-icon>
                        </div>
                      </td>
                      <td className="py-2">
                        <div className="flex justify-center items-center gap-3">
                          <lord-icon
                            src="https://cdn.lordicon.com/gwlusjdu.json"
                            trigger="hover"
                            style={{
                              width: "25px",
                              height: "25px",
                              cursor: "pointer",
                            }}
                            onClick={() => {
                              editPassword(i.id);
                            }}
                          ></lord-icon>
                          <lord-icon
                            src="https://cdn.lordicon.com/skkahier.json"
                            trigger="hover"
                            style={{
                              width: "25px",
                              height: "25px",
                              cursor: "pointer",
                            }}
                            onClick={() => {
                              deletePassword(i.id);
                            }}
                          ></lord-icon>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </>
  );
};
export default Main;
