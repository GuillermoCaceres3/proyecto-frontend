import React, { useState } from 'react';
import { Form, Button, InputGroup, Alert } from 'react-bootstrap';
import axios from 'axios';
import './RecipeForm.css';

const RecipeForm = () => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [ingredients, setIngredients] = useState([{ name: '', quantity: '', unit: '' }]);
  const [steps, setSteps] = useState([{ stepNumber: 1, instruction: '' }]);
  const [tags, setTags] = useState([]);
  const [prepTime, setPrepTime] = useState('');
  const [cookTime, setCookTime] = useState('');
  const [servings, setServings] = useState('');
  const [photos, setPhotos] = useState([]);
  const [errors, setErrors] = useState([]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    
    const validationErrors = validateFields();
    if (validationErrors.length > 0) {
      setErrors(validationErrors);
      return;
    }
  
    const formData = new FormData();
    formData.append('title', title);
    formData.append('description', description);
    formData.append('prepTime', prepTime);
    formData.append('cookTime', cookTime);
    formData.append('servings', servings);
    formData.append('tags', tags);
  
    formData.append('tags', JSON.stringify(tags));  
  
    ingredients.forEach((ingredient, index) => {
      formData.append(`ingredients[${index}][name]`, ingredient.name);
      formData.append(`ingredients[${index}][quantity]`, ingredient.quantity);
      formData.append(`ingredients[${index}][unit]`, ingredient.unit);
    });
  
    steps.forEach((step, index) => {
      formData.append(`steps[${index}][stepNumber]`, step.stepNumber);
      formData.append(`steps[${index}][instruction]`, step.instruction);
    });
  
    Array.from(photos).forEach((file) => {
      formData.append('photos', file);
    });
  
  
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        setErrors(['Token de autenticación no encontrado. Por favor, inicie sesión.']);
        return;
      }
      const response = await axios.post(
<<<<<<< HEAD
        `${import.meta.env.VITE_API_URL}/recipes`,
=======
        import.meta.env.VITE_API_URL + '/recipes',
>>>>>>> origin/main
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'multipart/form-data',
          },
        }
      );
      if (response.status === 201) {
        alert('Receta creada con éxito');
        setTitle('');
        setDescription('');
        setIngredients([{ name: '', quantity: '', unit: '' }]);
        setSteps([{ stepNumber: '', instruction: '' }]);
        setTags('');
        setPrepTime('');
        setCookTime('');
        setServings('');
        setPhotos([]);
        setErrors([]); 
      }
    } catch (error) {
      if (error.response) {
        setErrors([error.response.data.message || 'Error al crear la receta']);
      } else {
        setErrors(['Hubo un problema con la solicitud']);
      }
    }
  };
  
  

  const validateFields = () => {
    const newErrors = [];

    if (!title.trim()) newErrors.push('El título no puede estar vacío.');
    if (!description.trim()) newErrors.push('La descripción no puede estar vacía.');
    if (!prepTime.trim()) newErrors.push('El tiempo de preparación no puede estar vacío.');
    if (!cookTime.trim()) newErrors.push('El tiempo de cocción no puede estar vacío.');
    if (!servings.trim()) newErrors.push('Las porciones no pueden estar vacías.');

    ingredients.forEach((ingredient, index) => {
      if (!ingredient.name.trim()) newErrors.push(`Ingrediente #${index + 1}: Nombre no puede estar vacío.`);
      if (!ingredient.quantity.trim()) newErrors.push(`Ingrediente #${index + 1}: Cantidad no puede estar vacía.`);
      if (!ingredient.unit.trim()) newErrors.push(`Ingrediente #${index + 1}: Unidad no puede estar vacía.`);
    });

    steps.forEach((step, index) => {
      if (!step.stepNumber) newErrors.push(`Paso #${index + 1}: Número de paso no puede estar vacío.`);
      if (!step.instruction.trim()) newErrors.push(`Paso #${index + 1}: Instrucción no puede estar vacía.`);
    });

    if (!photos || photos.length === 0) newErrors.push('Debe incluir al menos una foto.');

    return newErrors;
  };

  const handleAddIngredient = () => {
    setIngredients([...ingredients, { name: '', quantity: '', unit: '' }]);
  };

  const handleAddStep = () => {
    setSteps([...steps, { stepNumber: '', instruction: '' }]);
  };

  return (
    <div className="form-div">
      <h2>Agregar nueva receta</h2>
      <Form className="recipe-form" onSubmit={handleSubmit}>
        {errors.length > 0 && (
          <Alert variant="danger">
            <ul>
              {errors.map((error, idx) => (
                <li key={idx}>{error}</li>
              ))}
            </ul>
          </Alert>
        )}

        <Form.Group controlId="title">
          <Form.Label>Título:</Form.Label>
          <Form.Control
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </Form.Group>

        <Form.Group controlId="description">
          <Form.Label>Descripción:</Form.Label>
          <Form.Control
            as="textarea"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />
        </Form.Group>

        <Form.Group>
          <Form.Label>Fotos principal de la Receta:</Form.Label>
          <Form.Control
            type="file"
            accept="image/*"
            multiple
            onChange={(e) => setPhotos(e.target.files)}
            name="photos"
            required
          />
        </Form.Group>

        <div className="recipe-form-section">
          <h3>Ingredientes</h3>
          {ingredients.map((ingredient, index) => (
            <InputGroup key={index} className="mb-2">
              <Form.Control
                type="text"
                placeholder="Nombre del ingrediente"
                value={ingredient.name}
                onChange={(e) => {
                  const newIngredients = [...ingredients];
                  newIngredients[index].name = e.target.value;
                  setIngredients(newIngredients);
                }}
                required
              />
              <Form.Control
                type="text"
                placeholder="Cantidad"
                value={ingredient.quantity}
                onChange={(e) => {
                  const newIngredients = [...ingredients];
                  newIngredients[index].quantity = e.target.value;
                  setIngredients(newIngredients);
                }}
                required
              />
              <Form.Control
                type="text"
                placeholder="Unidad"
                value={ingredient.unit}
                onChange={(e) => {
                  const newIngredients = [...ingredients];
                  newIngredients[index].unit = e.target.value;
                  setIngredients(newIngredients);
                }}
                required
              />
            </InputGroup>
          ))}
          <Button onClick={handleAddIngredient}>Agregar Ingrediente</Button>
        </div>

        <div className="recipe-form-section">
          <h3>Pasos</h3>
          {steps.map((step, index) => (
            <div key={index} className="mb-3">
              <Form.Control
                type="text"
                placeholder="Número de paso"
                value={step.stepNumber}
                onChange={(e) => {
                  const newSteps = [...steps];
                  newSteps[index].stepNumber = e.target.value;
                  setSteps(newSteps);
                }}
                required
              />
              <Form.Control
                as="textarea"
                placeholder="Instrucción"
                value={step.instruction}
                onChange={(e) => {
                  const newSteps = [...steps];
                  newSteps[index].instruction = e.target.value;
                  setSteps(newSteps);
                }}
                required
              />
            </div>
          ))}
          <Button onClick={handleAddStep}>Agregar Paso</Button>
        </div>

        <Form.Group controlId="prepTime">
          <Form.Label>Tiempo de Preparación (min):</Form.Label>
          <Form.Control
            type="number"
            value={prepTime}
            onChange={(e) => setPrepTime(e.target.value)}
            required
          />
        </Form.Group>

        <Form.Group controlId="cookTime">
          <Form.Label>Tiempo de Cocción (min):</Form.Label>
          <Form.Control
            type="number"
            value={cookTime}
            onChange={(e) => setCookTime(e.target.value)}
            required
          />
        </Form.Group>

        <Form.Group controlId="servings">
          <Form.Label>Porciones:</Form.Label>
          <Form.Control
            type="number"
            value={servings}
            onChange={(e) => setServings(e.target.value)}
            required
          />
        </Form.Group>

        <Form.Group controlId="tags">
          <Form.Label>Etiquetas (separadas por comas):</Form.Label>
          <Form.Control
            type="text"
            value={tags.join(', ')}
            onChange={(e) => setTags(e.target.value.split(',').map(tag => tag.trim()))}
          />
        </Form.Group>

        <Button type="submit">Guardar Receta</Button>
      </Form>
    </div>
  );
};

export default RecipeForm;

