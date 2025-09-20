let habitaciones = [];

exports.index = (req, res) => {
  res.render('index57', { habitaciones });
};

exports.create = (req, res) => {
  res.render('create57');
};

exports.store = (req, res) => {
  const { id, noHabitacion } = req.body;
  habitaciones.push({ id, noHabitacion });
  res.redirect('/');
};

exports.show = (req, res) => {
  const { id } = req.params;
  const habitacion = habitaciones.find(h => h.id === id);
  res.render('show57', { habitacion });
};
