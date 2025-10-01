import { Circle, Line, Rect } from "react-konva";
import { Fragment } from "react/jsx-runtime";
import { Tool, WhiteboardElement } from "./Whiteboard";
import { Dispatch, RefObject, SetStateAction } from "react";

export default function Element({ element, shapeRefs, tool, handleDragEnd, handleRectTransformEnd, handleCircleTransformEnd, handleErase, setSelectedId }: {
    element: WhiteboardElement,
    shapeRefs: RefObject<{ [key: string]: any }>,
    tool: Tool,
    handleDragEnd: (id: string, x: number, y: number) => void,
    handleRectTransformEnd: (e: any, id: string) => void,
    handleCircleTransformEnd: (e: any, id: string) => void,
    handleErase: (id: string) => void,
    setSelectedId: Dispatch<SetStateAction<string | null>>
}) {
    const sharedProps = {
        id: element.id,
        stroke: element.stroke,
        strokeWidth: element.strokeWidth,
        draggable: tool === "cursor",
        ref: (node: any) => (shapeRefs.current[element.id] = node) as any,
        onClick: () => tool === "eraser" ? handleErase(element.id) : setSelectedId(element.id),
        onMouseEnter: (e: any) => { if (tool === "eraser") e.target.stroke("red"); },
        onMouseLeave: (e: any) => { if (tool === "eraser") e.target.stroke(element.stroke); },
        onDragEnd: (e: any) => handleDragEnd(element.id, e.target.x(), e.target.y()),
    }
    
    return (
        <Fragment>
            { (element.type === "pen" || element.type === "line") &&
                <Line
                    points={element.points || []}
                    lineCap="round"
                    lineJoin="round"
                    { ...sharedProps }
                />
            }

            { element.type === "rect" &&
                <Rect
                    x={element.x}
                    y={element.y}
                    width={element.width}
                    height={element.height}
                    onTransformEnd={ (e: any) => handleRectTransformEnd(e, element.id) }
                    { ...sharedProps }
                />
            }
        
                                   
            { element.type === "circle" &&
                <Circle
                    x={element.x}
                    y={element.y}
                    radius={element.radius}
                    onTransformEnd={ (e: any) => handleCircleTransformEnd(e, element.id) }
                   { ...sharedProps }
                />
            }
        </Fragment>
    );
}