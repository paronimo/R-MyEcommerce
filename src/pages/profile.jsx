function Profile() {
  return (
    <div>
      <h1>¡Hola, {Nombre.user}!</h1>
    
      <h2>Datos y Privacidad</h2>
        <p>Nombre: {Nombre.user}</p>
        <p>Email: {Nombre.email}</p>
    <buttom>Editar Perfil</buttom>
    <buttom>Eliminar Perfil</buttom>
    <buttom>Cambiar la Contraseña</buttom>
</div>
);
}
export default Profile;