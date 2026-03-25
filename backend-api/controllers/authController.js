const userModel = require('../models/userModel');

const register = (req, res) => {
    const { username, password } = req.body;

    userModel.findUser(username, (err, results) => {
        if (results.length > 0) {
            return res.json({ message: "Usuario ya existe" });
        }

        userModel.createUser(username, password, (err) => {
            if (err) return res.json({ message: "Error" });

            res.json({ message: "Usuario registrado correctamente" });
        });
    });
};

const login = (req, res) => {
    const { username, password } = req.body;

    userModel.findUser(username, (err, results) => {
        if (results.length === 0) {
            return res.json({ message: "Error en la autenticación" });
        }

        if (results[0].password !== password) {
            return res.json({ message: "Error en la autenticación" });
        }

        res.json({ message: "Autenticación satisfactoria" });
    });
};

module.exports = { register, login };