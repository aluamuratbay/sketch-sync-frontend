import { useState, useRef, useEffect } from "react";
import { Stage, Layer, Transformer } from "react-konva";
import { v4 as uuidv4 } from "uuid";
import Element from "./Element";
import Toolbar from "./Toolbar";

export type Tool = "cursor" | "pen" | "line" | "rect" | "circle" | "eraser";

export type WhiteboardElement = {
  id: string;
  type: "pen" | "line" | "rect" | "circle";
  points?: number[];
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  radius?: number;
  stroke: string;
  strokeWidth: number;
};

export default function Whiteboard({ stageRef, elements, setElements, editable } : { 
	stageRef: React.RefObject<any>,
	elements: WhiteboardElement[],
	setElements: (state: WhiteboardElement[]) => Promise<void>,
	editable: boolean
}) {
	const [tool, setTool] = useState<Tool>("cursor");
	const [color, setColor] = useState("#000000");
	const [strokeWidth, setStrokeWidth] = useState(16);
	const [history, setHistory] = useState<WhiteboardElement[][]>([]);
	const [selectedId, setSelectedId] = useState<string | null>(null);

	const isDrawing = useRef(false);
	const shapeRefs = useRef<{ [key: string]: any }>({});
	const transformerRef = useRef<any>(null);

	useEffect(() => {
		if (selectedId && transformerRef.current) {
			const node = shapeRefs.current[selectedId];
			if (node) {
				transformerRef.current.nodes([node]);
				transformerRef.current.getLayer().batchDraw();
			}
		} else {
			transformerRef.current?.nodes([]);
			transformerRef.current?.getLayer()?.batchDraw();
		}
	}, [selectedId, elements]);

	useEffect(() => {
		const undo = async () => {
			const prev = history[history.length - 1];
			if (!prev) return;
			setHistory(history.slice(0, -1));
			await setElements(prev);
		};

		const handleKeyDown = async (e: KeyboardEvent) => {
			const isMac = navigator.platform.toUpperCase().indexOf("MAC") >= 0;
			if ((isMac ? e.metaKey : e.ctrlKey) && e.key.toLowerCase() === "z") {
			e.preventDefault();
			if (e.shiftKey) {
				// optional: redo
				console.log("Redo triggered");
				// redo();
			} else {
				// undo
				await undo();
			}
			}
		};

		window.addEventListener("keydown", handleKeyDown);
		return () => window.removeEventListener("keydown", handleKeyDown);
	}, [history, elements, setElements]);

	const handleMouseDown = (e: any) => {
		const pos = e.target.getStage().getPointerPosition();
		if (!pos) return;
		if (tool === "cursor" || tool === "eraser") return;

		isDrawing.current = true;
		let newEl: WhiteboardElement | null = null;

		switch(tool) {
			case "pen": 
				newEl = {
					id: uuidv4(),
					type: "pen",
					points: [pos.x, pos.y],
					stroke: color,
					strokeWidth: strokeWidth / 10,
				};
				break;
			case "line":
				newEl = {
					id: uuidv4(),
					type: "line",
					points: [pos.x, pos.y, pos.x, pos.y],
					stroke: color,
					strokeWidth: strokeWidth / 10,
				};
				break;
			case "rect":
				newEl = {
					id: uuidv4(),
					type: "rect",
					x: pos.x,
					y: pos.y,
					width: 0,
					height: 0,
					stroke: color,
					strokeWidth: strokeWidth / 10,
				};
				break;
			case "circle":
				newEl = {
					id: uuidv4(),
					type: "circle",
					x: pos.x,
					y: pos.y,
					radius: 0,
					stroke: color,
					strokeWidth: strokeWidth / 10,
				};
				break;
		}

		if (newEl) {
			setHistory([...history, elements]);
			(async () => {
				await setElements([...elements, newEl]);
			})()
		}
	};

	const handleMouseMove = (e: any) => {
		if (!isDrawing.current) return;
		const point = e.target.getStage().getPointerPosition();
		if (!point) return;

		const updated = [...elements];
		let last = updated[updated.length - 1];

		if (tool === "pen" && last.type === "pen") {
			last.points = [...(last.points || []), point.x, point.y];
		} else if (tool === "line" && last.type === "line") {
			last.points = [last.points![0], last.points![1], point.x, point.y];
		} else if (tool === "rect" && last.type === "rect") {
			last.width = point.x - (last.x || 0);
			last.height = point.y - (last.y || 0);
		} else if (tool === "circle" && last.type === "circle") {
			const dx = point.x - (last.x || 0);
			const dy = point.y - (last.y || 0);
			last.radius = Math.sqrt(dx * dx + dy * dy);
		}

		(async () => {
			await setElements(updated);
		})()
	};

	const handleMouseUp = () => {
		isDrawing.current = false;
		setSelectedId(null);
	};

	const handleDragEnd = (id: string, x: number, y: number) => {
		const updated = elements.map((el) => el.id === id ? { ...el, x, y } : el);
		setElements(updated);
  	};

	const handleRectTransformEnd = (e: any, id: string) => {
		const node = e.target;
		const scaleX = node.scaleX();
		const scaleY = node.scaleY();

		const newWidth = node.width() * scaleX;
		const newHeight = node.height() * scaleY;

		node.scaleX(1);
		node.scaleY(1);  

		const updated = elements.map((el) => 
			el.id === id ?
			 { ...el, x: node.x(), y: node.y(), width:newWidth , height: newHeight } 
			: el);
		setElements(updated);
  	};

	const handleCircleTransformEnd = (e: any, id: string) => {
		const node = e.target;
		const scaleX = node.scaleX();
		const scaleY = node.scaleY();

		const newRadius = Math.max(5, node.radius() * (scaleX + scaleY) / 2);

		node.scaleX(1);
		node.scaleY(1);  

		const updated = elements.map((el) => 
			el.id === id ?
			 { ...el, x: node.x(), y: node.y(), radius: newRadius } 
			: el);
		setElements(updated);
  	};

	const handleErase = (id: string) => {
		setHistory([...history, elements]);
		(async () => {
			await setElements(elements.filter((el) => el.id !== id));
		})()
	};
	
 	return (
		<div style={{ display: "flex", height: "100vh" }}>
			<div style={{ flex: 1, position: "relative" }}>
				{/* @ts-ignore */}
				<Stage
					width={window.innerWidth - 280}
					height={window.innerHeight - 50}
					onMouseDown={handleMouseDown}
					onMousemove={handleMouseMove}
					onMouseup={handleMouseUp}
					ref={stageRef}
				>
					<Layer>
						{elements.map((element) => 
							<Element 
								key={element.id}
								element={element}
								shapeRefs={shapeRefs}
								tool={tool}
								handleDragEnd={handleDragEnd}
								handleRectTransformEnd={handleRectTransformEnd}
								handleCircleTransformEnd={handleCircleTransformEnd}
								handleErase={handleErase}
								setSelectedId={setSelectedId}
							/>
						)}

						<Transformer ref={transformerRef} />
					</Layer>
				</Stage>

				<div
					style={{
						display: editable ? "none" : "block",
						position: "absolute",
						top: 0,
						left: 0,
						width: "100%",
						height: "100%",
						background: "transparent",
						pointerEvents: "auto",
					}}
				/>

				<Toolbar 
					setTool={setTool}
					color={color}
					setColor={setColor}
					strokeWidth={strokeWidth}
					setStrokeWidth={setStrokeWidth}
				/>
			</div>
		</div>
  	);
}
