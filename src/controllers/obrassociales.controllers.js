import {getConnection, sql} from '../database/connection.js';



// controlador en tu backend


export const getObrasSocialesPorPaciente = async (req, res) => {
  try {
    const { idcliente, idpaciente } = req.query; // viene de ?idPaciente=2304

    const pool = await getConnection();
    const result = await pool
      .request()
      .input("idcliente", sql.Int, idcliente) 
      .input("idpaciente", sql.Int, idpaciente) // tiene que coincidir exacto
      .execute("sp_buscar_obras_sociales_por_paciente");

    
    res.json(result.recordset); // devolvés solo el recordset
  } catch (error) {
    console.error("Error ejecutando SP:", error);
    res.status(500).send(error.message);
  }
};



export const getObrasSociales = async (req, res) =>{

try {
  
    const {
      Nombre,
      sigla,
      bandera
    } = req.query;
  
   
    
    const pool = await getConnection();
    const request = pool.request();

   
    request.input('obrasocial', sql.VarChar, Nombre);
    
    request.input('sigla', sql.VarChar, sigla);
    request.input('activopasivo', sql.Int, bandera);
     

    const result = await request.execute('sp_buscar_obras_sociales');


   // return res.json(result.recordset);
   return res.json({
      
      
      total: result.recordsets[0][0].Total,
      registros: result.recordsets[1]
    });

} catch (error) {
 
  return res.status(500).json({ message: 'Error en el servidor' }); // Enviar un mensaje de error al cliente
}
};


export const putObraSocialDesafectarPaciente = async (req, res) => {
 try {
  const {
    idcliente,
    idpaciente,
    idobrasocial,
    idusuario
   
  } = req.body || {};
   
    const pool = await getConnection();
    const request = pool.request();
    let result;
    const altabaja = 0;
 

     request.input('idcliente', sql.Int, idcliente);
    request.input('idpaciente', sql.Int, idpaciente);
    request.input('idobrasocial', sql.Int, idobrasocial);
    request.input('altabaja', sql.Bit, altabaja);
    request.input('idusuario', sql.Int, idusuario);


    result = await request.execute('sp_paciente_obrasocial_transitar_activo_pasivo');



    return res.status(201).json({
      message: 'Profesional dado de baja éxitosamente',

    });
  } catch (error) {

    return res.status(500).json({
      message: 'Error en el servidor'
    }, error);
  }
};


export const putObraSocialAsignarPaciente = async (req, res) => {


 try {
  const {
    idcliente,
    idpaciente,
    idobrasocial,
    
    idusuario
   
  } = req.body || {};

 
    const pool = await getConnection();
    const request = pool.request();
    let result;
    const altabaja = 1;

    
    request.input('idcliente', sql.Int, idcliente);
    request.input('idpaciente', sql.Int, idpaciente);
    request.input('idobrasocial', sql.Int, idobrasocial);
    request.input('altabaja', sql.Bit, altabaja);
    request.input('idusuario', sql.Int, idusuario);
    
 

    result = await request.execute('sp_paciente_obrasocial_transitar_activo_pasivo');


    res.status(201).json({
      message: 'Obra social asignada exitósamente'

    });
  } catch (error) {
    console.error('Error en la ejecución del procedimiento almacenado:', error);
    res.status(500).json({
      message: 'Error en el servidor'
    });
  }
};


export const putObraSocialActivar = async (req, res) => {


 try {
  const {

    idcliente,
    idobrasocial
   
  } = req.body || {};

 
    const pool = await getConnection();
    const request = pool.request();
    let result;
    



   
    request.input('idcliente', sql.Int, idcliente);
    request.input('idobrasocial', sql.Int, idobrasocial);
    
    
    
   


    result = await request.execute('sp_obrasocial_transitar_activo');


    res.status(201).json({
      message: 'Obra social asignada exitósamente'

    });
  } catch (error) {
    console.error('Error en la ejecución del procedimiento almacenado:', error);
    res.status(500).json({
      message: 'Error en el servidor'
    });
  }
};

export const getObrasSocialesxCliente = async (req, res) =>{

try {
  
    const {
      idcliente,
      Nombre,
      sigla,
      bandera
    } = req.query;
  

    
    const pool = await getConnection();
    const request = pool.request();

   
    request.input('idcliente', sql.Int, idcliente);
    request.input('obrasocial', sql.VarChar, Nombre);
    
    request.input('sigla', sql.VarChar, sigla);
    request.input('activopasivo', sql.Int, bandera);
     
    const result = await request.execute('sp_Buscar_Obras_Sociales_x_cliente');


   // return res.json(result.recordset);
   return res.json({
      
      
      total: result.recordsets[0][0].Total,
      registros: result.recordsets[1]
    });

} catch (error) {
 
  return res.status(500).json({ message: 'Error en el servidor' }); // Enviar un mensaje de error al cliente
}
};


