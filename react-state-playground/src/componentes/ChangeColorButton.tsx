import { useState } from "react";

export const ChangeColorButton = () => {
  const arrayColor = [ '0', '1', '2', '3', '4', '5', '6', '7', '8', '9', 'A', 'B', 'C', 'D', 'E', 'F' ];
  const [ color, setColor ] = useState<string>('')

  const handleChooseColor = () => {
    const newColor = Array.from({ length: 6 }).reduce<string>((acc) => { //Tipar el reduce como string para que no dé problemas. Arra.from crea un array vacío de 6 posiciones que irá llenando el acumulador.
      const random = Math.floor(Math.random() * arrayColor.length)
      return acc + arrayColor[random]
    }, '#')

    setColor(newColor)

    document.documentElement.style.setProperty(
      '--background-color',
      newColor
    )

    const textColor = getContrastColor(newColor) //Cambiar color de texto

    document.documentElement.style.setProperty(
      '--text-color',
      textColor
    )
  }

  //función para calcular el brillo y poner el texto en contraste.
  const getContrastColor = (hexColor:string) => {  
    const hex = hexColor.replace('#', '')

    // convertir a RGB
    const r = parseInt(hex.substring(0, 2), 16)
    const g = parseInt(hex.substring(2, 4), 16)
    const b = parseInt(hex.substring(4, 6), 16)

    // calcular luminosidad
    const brightness = (r * 299 + g * 587 + b * 114) / 1000

    return brightness > 128 ? '#000000' : '#ffffff'
  }

  return (
    <button
      className="inline-flex items-center cursor-pointer border rounded-md p-3"
      onClick={handleChooseColor}
    >
      Cambia el color de fondo
    </button>
  );
};
