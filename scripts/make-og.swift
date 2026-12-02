import AppKit
let width=1200,height=630
let bitmap=NSBitmapImageRep(bitmapDataPlanes:nil,pixelsWide:width,pixelsHigh:height,bitsPerSample:8,samplesPerPixel:4,hasAlpha:true,isPlanar:false,colorSpaceName:.deviceRGB,bytesPerRow:0,bitsPerPixel:0)!
NSGraphicsContext.saveGraphicsState();NSGraphicsContext.current=NSGraphicsContext(bitmapImageRep:bitmap)
NSColor(srgbRed:23/255,green:96/255,blue:223/255,alpha:1).setFill();NSBezierPath(rect:NSRect(x:0,y:0,width:width,height:height)).fill()
func text(_ s:String,_ x:CGFloat,_ y:CGFloat,_ size:CGFloat,_ weight:NSFont.Weight = .regular,_ alpha:CGFloat=1){(s as NSString).draw(at:NSPoint(x:x,y:y),withAttributes:[.font:NSFont.systemFont(ofSize:size,weight:weight),.foregroundColor:NSColor.white.withAlphaComponent(alpha)])}
NSImage(contentsOfFile:"public/assets/app-icon.png")!.draw(in:NSRect(x:65,y:490,width:68,height:68))
text("SayType",138,495,37,.semibold)
text("Говорите.",70,326,88,.medium)
text("Текст появится.",70,222,88,.medium)
text("Локальная диктовка для Mac",75,149,27,.regular,0.8)
text("saytype.vkrbt.me",75,54,21,.medium,0.8)
let box=NSBezierPath(roundedRect:NSRect(x:925,y:56,width:200,height:84),xRadius:23,yRadius:23);NSColor.white.withAlphaComponent(0.13).setFill();box.fill();text("⌥",949,67,48,.regular);text("Говорите",1007,86,19,.medium)
NSGraphicsContext.restoreGraphicsState()
try bitmap.representation(using:.png,properties:[:])!.write(to:URL(fileURLWithPath:"public/og.png"))
