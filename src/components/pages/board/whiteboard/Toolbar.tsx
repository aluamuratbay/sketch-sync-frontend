import LineWeightIcon from '@mui/icons-material/LineWeight';
import cursorSvg from "../../../../assets/images/cursor.svg";
import penSvg from "../../../../assets/images/pen.svg";
import eraserSvg from "../../../../assets/images/eraser.svg";
import squareSvg from "../../../../assets/images/square.svg";
import circleSvg from "../../../../assets/images/circle.svg";
import lineSvg from "../../../../assets/images/line.svg";
import { IconButton } from '@mui/material';

export default function Toolbar({ setTool, color, setColor, strokeWidth, setStrokeWidth } : {
    setTool: any,
    color: any,
    setColor: any,
    strokeWidth: any,
    setStrokeWidth: any
}) {
    return (
        <div className="toolbarContainer">
            <IconButton onClick={() => setTool("cursor")} className="iconButton">
                <img src={cursorSvg} alt='Cursor icon' />
            </IconButton>

            <div className="toolbarDivider" />

            <IconButton onClick={() => setTool("pen")} className="iconButton">
                <img src={penSvg} alt='Pen icon' />
            </IconButton>

            <IconButton onClick={() => setTool("line")} className="iconButton">
                <img src={lineSvg} alt='Line icon' />
            </IconButton>
        
            <IconButton onClick={() => setTool("rect")} className="iconButton">
                 <img src={squareSvg} alt='Square icon' />
            </IconButton>

            <IconButton onClick={() => setTool("circle")} className="iconButton">
                 <img src={circleSvg} alt='Circle icon' />
            </IconButton>
          
            <IconButton onClick={() => setTool("eraser")} className="iconButton">
                <img src={eraserSvg} alt='Eraser icon' />
            </IconButton>

            <div className="toolbarDivider" />
            
            <input 
                type="color"
                value={color} 
                onChange={(e) => setColor(e.target.value)}
                style={{ marginRight: 5 }}
            />
            <div style={{ width: 60 }}>{ color }</div>
           
            <div className="toolbarDivider" />
            
            <LineWeightIcon style={{ marginRight: 5  }} />
            <div style={{ width: 20, marginRight: 5 }}>{ strokeWidth }</div>
            <input
                type="range"
                min="1"
                max="100"
                value={strokeWidth}
                onChange={(e) => setStrokeWidth(Number(e.target.value))}
                style={{ cursor: "pointer" }} 
            />
        </div>
    )
}