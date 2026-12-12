function madridDate(now = new Date()) {
  return new Intl.DateTimeFormat('sv-SE', {
    timeZone:'Europe/Madrid', day:'2-digit', month:'2-digit', year:'numeric'
  }).format(now);
}

function prepare(input, today) {
  const {name, idea, date, people, flavour, notes, reference} =
    Object.fromEntries(Object.entries(input).map(([field,value])=>[field, value.trim()]));
  if (!idea) return {error:'idea'};
  if (date) {
    const day = new Date(date);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || isNaN(day) ||
        day.toISOString().slice(0,10)!==date || date<today) return {error:'date'};
  }
  if (people && !/^[1-9]\d*$/.test(people)) return {error:'people'};
  const message = [
    '¡Hola, Vero!' + (name ? ' Soy '+name+'.' : '') + ' Me gustaría encargar una tarta.',
    'Idea: '+idea,
    reference && 'Referencia: '+reference,
    date && 'Fecha: '+date.split('-').reverse().join('/'),
    people && 'Personas: '+people,
    flavour && 'Sabores: '+flavour,
    notes && 'Ingredientes y otros detalles: '+notes,
    '¿Me puedes confirmar disponibilidad y presupuesto?'
  ].filter(Boolean).join('\n');
  return {message, url:'https://wa.me/34618871441?text='+encodeURIComponent(message)};
}
if (typeof module!=='undefined') module.exports = {prepare, madridDate};
