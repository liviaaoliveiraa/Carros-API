import dados from './../models/dados.js';

const { carros } = dados;

const getAllCarros =(req, res) => {
    let resultado = carros;

    res.status(200).json({
        total:resultado.length,
        data:resultado
    });
}

const getCarrosById = (req, res) => {
    const id = parseInt(req.params.id);

    const carro = carros.find (c => c.id === id);

    res.status(200).json({
        total:carro.length,
        carro: carro
    })
};
    
const createCarro = (req, res) => {
    const { nome, modelo, cor, tipo, ano } = req.body;

    if (!nome || !modelo ){
        return res.status(400).json({
            success:false,
            message:"Nome e Modelo são obrigatórios"
        });
    }
    const novoCarro = {
        id: carros.length + 1,
        nome: nome,
        modelo: modelo,
        cor: cor,
        tipo: tipo,
        ano: parseInt (ano)
    }

    carros.push(novoCarro);

    res.status(200).json({
        success:true,
        message: "Novo carro Criado com sucesso!⚡",
        carros:novoCarro
    });
}

const deleteCarro = (req, res) => {
    const id = parseInt(req.params.id);

    if(isNaN(id)){
        return res.status(400).json({
            success:false,
            message:"O ID deve ser válido"
        })
    }

    const carroParaRemover = carros.find(c => c.id ===id);

    if (!carroParaRemover) {
        return res.status(404).json({
            success:false,
            message:`Carro com id${id} não existe`
        })
    }

    const carrosFiltrados = carros.filter(carro => carro.id !== id);

    carros.splice(0, carros.lenght, ...carrosFiltrados);

    res.status(200).json({
        success:true,
        message: ` O carro com o id${id} foi removido com sucesso`
    })
}

const updateCarro = (req, res) => {
    const id = parseInt(req.params.id);
    const { nome, modelo, cor, tipo, ano} = req.body;

    const idParaEditar = id;

    if(isNaN(idParaEditar)){
        return res.status(400).json({
            success: false,
            message: "O id deve ser um numero válido"
        })
    }

    const carroExiste = carros.find(c => c.id === idParaEditar);
    if(!carroExiste){;
      return res.status(404).json({
        success:false,
        message:`O carro com o id ${idParaEditar} não existe`
      })
    }

    const carrosAtualizados = carros.map(carro => carro.id === idParaEditar ? {
        ...carro,
        ...(nome && { nome }),
        ...(modelo && { modelo }),
        ...(cor && { cor }),
        ...(tipo && { tipo }),
        ...(ano && { ano: parseInt (ano)})

    }
    :carro

);

carros.splice(0, carros.length, ...carrosAtualizados);

const carrosEditado = carros.find (c => c.id === idParaEditar);
res.status(200).json({
    success:true,
    message:"Dados Atualizados com sucessso",
    carro: carrosEditado
})

}

export {getAllCarros, getCarrosById, createCarro, deleteCarro, updateCarro}