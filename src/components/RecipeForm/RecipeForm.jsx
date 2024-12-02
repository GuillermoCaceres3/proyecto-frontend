import React, { useState } from 'react';
import { Form, Button, InputGroup, Alert } from 'react-bootstrap';

import './RecipeForm.css';

const RecipeForm = () => {
  const [ingredients, setIngredients] = useState([{ name: '', quantity: '', unit: '' }]);
  const [steps, setSteps] = useState([{ stepNumber: '', instruction: '', image: null }]);
  const [errors, setErrors] = useState([]);
  const [tags, setTags] = useState('');
  const [formFields, setFormFields] = useState({
    title: '',
    description: '',
    prepTime: '',
    cookTime: '',
    servings: '',
  });

  const allowedUnits = ['g', 'kg', 'ml', 'l', 'tsp', 'tbsp', 'cup', 'pcs'];
  const allowedTagsPattern = /^[a-zA-ZáéíóúñÁÉÍÓÚÑ, ]*$/;
  const allowedIngredientNamePattern = /^[a-zA-ZáéíóúñÁÉÍÓÚÑ ]*$/;

  const handleInputChange = (e, index, field, arrayName) => {
    if (arrayName === 'formFields') {
      // Actualiza los campos principales del formulario
      setFormFields({ ...formFields, [field]: e.target.value });
    } else if (arrayName === 'ingredients' || arrayName === 'steps') {
      // Verifica que el estado correspondiente exista
      const array = arrayName === 'ingredients' ? ingredients : steps;
      if (!array) {
        console.error(`El array ${arrayName} no está definido.`);
        return;
      }

      // Crea una copia del array y actualiza el valor del campo específico
      const updatedArray = [...array];
      updatedArray[index][field] =
        e.target.type === 'file' ? e.target.files[0] : e.target.value;

      // Actualiza el estado correspondiente
      if (arrayName === 'ingredients') {
        setIngredients(updatedArray);
      } else if (arrayName === 'steps') {
        setSteps(updatedArray);
      }
    } else {
      console.error('Nombre de array inválido:', arrayName);
    }
  };


  const validateFields = () => {
    const newErrors = [];

    // Validar campos principales
    Object.entries(formFields).forEach(([key, value]) => {
      if (!value.trim()) newErrors.push(`${key.charAt(0).toUpperCase() + key.slice(1)} no puede estar vacío.`);
    });

    // Validar ingredientes
    ingredients.forEach((ingredient, index) => {
      if (!ingredient.name.trim() || !allowedIngredientNamePattern.test(ingredient.name)) {
        newErrors.push(`Ingrediente #${index + 1}: Nombre inválido o vacío.`);
      }
      if (!ingredient.quantity.trim()) {
        newErrors.push(`Ingrediente #${index + 1}: Cantidad no puede estar vacía.`);
      }
      if (!allowedUnits.includes(ingredient.unit.trim())) {
        newErrors.push(`Ingrediente #${index + 1}: Unidad inválida.`);
      }
    });

    // Validar pasos
    steps.forEach((step, index) => {
      if (!step.stepNumber.trim()) {
        newErrors.push(`Paso #${index + 1}: Número de paso no puede estar vacío.`);
      }
      if (!step.instruction.trim()) {
        newErrors.push(`Paso #${index + 1}: Instrucción no puede estar vacía.`);
      }
      if (!step.image) {
        newErrors.push(`Paso #${index + 1}: Imagen requerida.`);
      }
    });

    // Validar etiquetas
    if (tags && !allowedTagsPattern.test(tags)) {
      newErrors.push('Las etiquetas solo pueden contener letras, comas, espacios, tildes y la letra "ñ".');
    }

    return newErrors;
  };

  const handleAddIngredient = () => {
    if (!ingredients.some((ing) => !ing.name.trim() || !ing.quantity.trim() || !ing.unit.trim())) {
      setIngredients([...ingredients, { name: '', quantity: '', unit: '' }]);
    } else {
      setErrors(['Por favor, complete todos los campos de ingredientes antes de agregar uno nuevo.']);
    }
  };

  const handleAddStep = () => {
    if (!steps.some((step) => !step.stepNumber.trim() || !step.instruction.trim() || !step.image)) {
      setSteps([...steps, { stepNumber: '', instruction: '', image: null }]);
    } else {
      setErrors(['Por favor, complete todos los campos de pasos antes de agregar uno nuevo.']);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateFields();
    if (validationErrors.length > 0) {
      setErrors(validationErrors);
    } else {
      setErrors([]);
      console.log('Formulario válido:', { ...formFields, ingredients, steps, tags });
    }
  };

  return (
    <div className="form-div" style={{ marginTop: '1rem', marginBottom: '2rem' }}>
      <h2>Agregar nueva receta</h2>
      <Form onSubmit={handleSubmit} className="recipe-form">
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
            value={formFields.title}
            onChange={(e) => handleInputChange(e, null, 'title', 'formFields')}
            required
          />
        </Form.Group>

        <Form.Group controlId="description">
          <Form.Label>Descripción:</Form.Label>
          <Form.Control
            as="textarea"
            value={formFields.description}
            onChange={(e) => handleInputChange(e, null, 'description', 'formFields')}
            required
          />
        </Form.Group>

        <Form.Group>
          <Form.Label>Fotos principal de la Receta:</Form.Label>
          <Form.Control type="file" accept="image/*" multiple required />
        </Form.Group>

        <div className="recipe-form-section">
          <h3>Ingredientes</h3>
          {ingredients.map((ingredient, index) => (
            <InputGroup key={index} className="mb-2">
              <Form.Control
                type="text"
                placeholder="Nombre del ingrediente"
                value={ingredient.name}
                onChange={(e) => handleInputChange(e, index, 'name', 'ingredients')}
                required
              />
              <Form.Control
                type="text"
                placeholder="Cantidad"
                value={ingredient.quantity}
                onChange={(e) => handleInputChange(e, index, 'quantity', 'ingredients')}
                required
              />
              <Form.Control
                type="text"
                placeholder="Unidad"
                value={ingredient.unit}
                onChange={(e) => handleInputChange(e, index, 'unit', 'ingredients')}
                required
              />
            </InputGroup>
          ))}
          <Button onClick={handleAddIngredient}>
            Agregar Ingrediente
          </Button>
        </div>

        <div className="recipe-form-section">
          <h3>Pasos</h3>
          {steps.map((step, index) => (
            <div key={index} className="mb-3">
              <Form.Control
                type="text"
                placeholder="Número de paso"
                value={step.stepNumber}
                onChange={(e) => handleInputChange(e, index, 'stepNumber', 'steps')}
                required
              />
              <Form.Control
                as="textarea"
                placeholder="Instrucción"
                value={step.instruction}
                onChange={(e) => handleInputChange(e, index, 'instruction', 'steps')}
                required
              />
              <Form.Control
                type="file"
                accept="image/*"
                onChange={(e) => handleInputChange(e, index, 'image', 'steps')}
                required
              />
            </div>
          ))}
          <Button onClick={handleAddStep}>
            Agregar Paso
          </Button>
        </div>

        <Form.Group controlId="prepTime">
          <Form.Label>Tiempo de Preparación (min):</Form.Label>
          <Form.Control
            type="number"
            value={formFields.prepTime}
            onChange={(e) => handleInputChange(e, null, 'prepTime', 'formFields')}
            required
          />
        </Form.Group>

        <Form.Group controlId="cookTime">
          <Form.Label>Tiempo de Cocción (min):</Form.Label>
          <Form.Control
            type="number"
            value={formFields.cookTime}
            onChange={(e) => handleInputChange(e, null, 'cookTime', 'formFields')}
            required
          />
        </Form.Group>

        <Form.Group controlId="servings">
          <Form.Label>Porciones:</Form.Label>
          <Form.Control
            type="number"
            value={formFields.servings}
            onChange={(e) => handleInputChange(e, null, 'servings', 'formFields')}
            required
          />
        </Form.Group>

        <Form.Group controlId="tags">
          <Form.Label>Etiquetas (separadas por comas):</Form.Label>
          <Form.Control
            type="text"
            value={tags}
            onChange={(e) => setTags(e.target.value)}
          />
        </Form.Group>

        <Button type="submit">
          Guardar Receta
        </Button>      </Form>
    </div>
  );
};

export default RecipeForm;
