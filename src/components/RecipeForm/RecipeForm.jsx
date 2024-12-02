import React, { useState } from 'react';
import { Form, Button, InputGroup } from 'react-bootstrap';

import './RecipeForm.css';

const RecipeForm = () => {
  const [ingredients, setIngredients] = useState([{ name: '', quantity: '', unit: '' }]);
  const [steps, setSteps] = useState([{ stepNumber: '', instruction: '', image: null }]);

  const handleAddIngredient = () => {
    setIngredients([...ingredients, { name: '', quantity: '', unit: '' }]);
  };

  const handleAddStep = () => {
    setSteps([...steps, { stepNumber: '', instruction: '', image: null }]);
  };

  const handleInputChange = (e, index, field, arrayName) => {
    const updatedArray = [...(arrayName === 'ingredients' ? ingredients : steps)];
    updatedArray[index][field] = e.target.type === 'file' ? e.target.files[0] : e.target.value;
    arrayName === 'ingredients' ? setIngredients(updatedArray) : setSteps(updatedArray);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form Submitted:', { ingredients, steps });
  };

  return (
    <div className="form-div" style={{ marginTop: '1rem', marginBottom: '2rem' }}>
      <h2>Agregar nueva receta</h2>
      <Form onSubmit={handleSubmit} className="recipe-form">
        <Form.Group controlId="title">
          <Form.Label>Título:</Form.Label>
          <Form.Control type="text" name="title" required />
        </Form.Group>

        <Form.Group controlId="description">
          <Form.Label>Descripción:</Form.Label>
          <Form.Control as="textarea" name="description" required />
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
          <Button onClick={handleAddIngredient} variant="secondary">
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
          <Button onClick={handleAddStep} variant="secondary">
            Agregar Paso
          </Button>
        </div>

        <Form.Group controlId="prepTime">
          <Form.Label>Tiempo de Preparación (min):</Form.Label>
          <Form.Control type="number" name="prepTime" required />
        </Form.Group>

        <Form.Group controlId="cookTime">
          <Form.Label>Tiempo de Cocción (min):</Form.Label>
          <Form.Control type="number" name="cookTime" required />
        </Form.Group>

        <Form.Group controlId="servings">
          <Form.Label>Porciones:</Form.Label>
          <Form.Control type="number" name="servings" required />
        </Form.Group>

        <Form.Group controlId="tags">
          <Form.Label>Etiquetas (separadas por comas):</Form.Label>
          <Form.Control type="text" name="tags" />
        </Form.Group>

        <Button type="submit" variant="secondary">
          Guardar Receta
        </Button>
      </Form>
    </div>
  );
};

export default RecipeForm;
