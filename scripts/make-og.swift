import AppKit
let width=1200,height=630
let bitmap=NSBitmapImageRep(bitmapDataPlanes:nil,pixelsWide:width,pixelsHigh:height,bitsPerSample:8,samplesPerPixel:4,hasAlpha:true,isPlanar:false,colorSpaceName:.deviceRGB,bytesPerRow:0,bitsPerPixel:0)!
NSGraphicsContext.saveGraphicsState();NSGraphicsContext.current=NSGraphicsContext(bitmapImageRep:bitmap)
NSColor(srgbRed:23/255,green:96/255,blue:223/255,alpha:1).setFill();NSBezierPath(rect:NSRect(x:0,y:0,width:width,height:height)).fill()
func text(_ s:String,_ x:CGFloat,_ y:CGFloat,_ size:CGFloat,_ weight:NSFont.Weight = .regular,_ alpha:CGFloat=1){(s as NSString).draw(at:NSPoint(x:x,y:y),withAttributes:[.font:NSFont.systemFont(ofSize:size,weight:weight),.foregroundColor:NSColor.white.withAlphaComponent(alpha)])}
let transform=NSAffineTransform();transform.translateX(by:58,yBy:563);transform.scaleX(by:0.65,yBy:-0.65);transform.concat()
let p=NSBezierPath();p.move(to:.init(x:55,y:34));p.line(to:.init(x:99,y:34));p.curve(to:.init(x:94,y:54),controlPoint1:.init(x:115,y:34),controlPoint2:.init(x:109,y:54));p.line(to:.init(x:60,y:54));p.curve(to:.init(x:61,y:71),controlPoint1:.init(x:45,y:54),controlPoint2:.init(x:47,y:68));p.curve(to:.init(x:28,y:51),controlPoint1:.init(x:37,y:71),controlPoint2:.init(x:26,y:63));p.curve(to:.init(x:55,y:34),controlPoint1:.init(x:30,y:41),controlPoint2:.init(x:40,y:34));p.close();p.move(to:.init(x:66,y:60));p.curve(to:.init(x:99,y:80),controlPoint1:.init(x:90,y:60),controlPoint2:.init(x:101,y:68));p.curve(to:.init(x:72,y:97),controlPoint1:.init(x:97,y:90),controlPoint2:.init(x:87,y:97));p.line(to:.init(x:28,y:97));p.curve(to:.init(x:33,y:77),controlPoint1:.init(x:12,y:97),controlPoint2:.init(x:18,y:77));p.line(to:.init(x:67,y:77));p.curve(to:.init(x:66,y:60),controlPoint1:.init(x:82,y:77),controlPoint2:.init(x:80,y:63));p.close();NSColor.white.setFill();p.fill();transform.invert();transform.concat()
text("SayType",138,495,37,.semibold)
text("Говорите.",70,326,88,.medium)
text("Текст появится.",70,222,88,.medium)
text("Локальная диктовка для Mac",75,149,27,.regular,0.8)
text("saytype.vkrbt.me",75,54,21,.medium,0.8)
let box=NSBezierPath(roundedRect:NSRect(x:925,y:56,width:200,height:84),xRadius:23,yRadius:23);NSColor.white.withAlphaComponent(0.13).setFill();box.fill();text("⌥",949,67,48,.regular);text("Говорите",1007,86,19,.medium)
NSGraphicsContext.restoreGraphicsState()
try bitmap.representation(using:.png,properties:[:])!.write(to:URL(fileURLWithPath:"public/og.png"))
