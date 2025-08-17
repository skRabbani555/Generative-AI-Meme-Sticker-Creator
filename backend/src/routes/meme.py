from flask import Blueprint, request, jsonify, current_app
from PIL import Image, ImageDraw, ImageFont
import os
import uuid
import base64
from io import BytesIO
import openai

meme_bp = Blueprint('meme', __name__)

def get_font_size(image_width, image_height, text_length):
    """Calculate appropriate font size based on image dimensions and text length"""
    # More aggressive base font size calculation
    base_size = min(image_width, image_height) // 6  # Increased from 8 to 6
    
    # Less aggressive text length adjustment
    if text_length > 30:
        base_size = int(base_size * 0.8)
    elif text_length > 20:
        base_size = int(base_size * 0.85)
    elif text_length > 15:
        base_size = int(base_size * 0.9)
    elif text_length > 10:
        base_size = int(base_size * 0.95)
    
    # More generous minimum and maximum font sizes
    min_size = max(36, image_width // 20)  # Increased minimum from 24 to 36, and from 1/25th to 1/20th
    max_size = min(200, image_width // 3)  # Increased maximum from 120 to 200, and from 1/4th to 1/3rd
    
    return max(min_size, min(base_size, max_size))

def draw_text_with_outline(draw, position, text, font, fill_color='white', outline_color='black', outline_width=3):
    """Draw text with a thick outline for better visibility"""
    x, y = position
    
    # Draw outline by drawing text in multiple positions around the main position
    for dx in range(-outline_width, outline_width + 1):
        for dy in range(-outline_width, outline_width + 1):
            if dx != 0 or dy != 0:
                draw.text((x + dx, y + dy), text, font=font, fill=outline_color)
    
    # Draw the main text
    draw.text(position, text, font=font, fill=fill_color)

def add_meme_text(image, top_text='', bottom_text=''):
    """Add meme text to image with improved visibility"""
    # Convert to RGB if necessary
    if image.mode != 'RGB':
        image = image.convert('RGB')
    
    # Create a copy to work with
    img_copy = image.copy()
    draw = ImageDraw.Draw(img_copy)
    
    width, height = img_copy.size
    
    # Process top text
    if top_text.strip():
        # Calculate font size for top text
        font_size = get_font_size(width, height, len(top_text))
        
        try:
            # Try to use a bold font - multiple fallback paths for different systems
            font_paths = [
                "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",  # Linux
                "C:/Windows/Fonts/arial.ttf",  # Windows Arial
                "C:/Windows/Fonts/calibri.ttf",  # Windows Calibri
                "C:/Windows/Fonts/tahoma.ttf",  # Windows Tahoma
                "C:/Windows/Fonts/verdana.ttf",  # Windows Verdana
            ]
            
            font = None
            for font_path in font_paths:
                try:
                    font = ImageFont.truetype(font_path, font_size)
                    break
                except:
                    continue
            
            if font is None:
                # If no system font found, use default
                font = ImageFont.load_default()
        except:
            font = ImageFont.load_default()
        
        # Get text dimensions
        bbox = draw.textbbox((0, 0), top_text, font=font)
        text_width = bbox[2] - bbox[0]
        text_height = bbox[3] - bbox[1]
        
        # Position text at top center with margin
        x = (width - text_width) // 2
        y = max(20, height // 20)  # 20px margin or 5% of height
        
        # Draw text with thick outline
        draw_text_with_outline(draw, (x, y), top_text, font, 
                             fill_color='white', outline_color='black', outline_width=6)
    
    # Process bottom text
    if bottom_text.strip():
        # Calculate font size for bottom text
        font_size = get_font_size(width, height, len(bottom_text))
        
        try:
            # Try to use a bold font - multiple fallback paths for different systems
            font_paths = [
                "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",  # Linux
                "C:/Windows/Fonts/arial.ttf",  # Windows Arial
                "C:/Windows/Fonts/calibri.ttf",  # Windows Calibri
                "C:/Windows/Fonts/tahoma.ttf",  # Windows Tahoma
                "C:/Windows/Fonts/verdana.ttf",  # Windows Verdana
            ]
            
            font = None
            for font_path in font_paths:
                try:
                    font = ImageFont.truetype(font_path, font_size)
                    break
                except:
                    continue
            
            if font is None:
                # If no system font found, use default
                font = ImageFont.load_default()
        except:
            font = ImageFont.load_default()
        
        # Get text dimensions
        bbox = draw.textbbox((0, 0), bottom_text, font=font)
        text_width = bbox[2] - bbox[0]
        text_height = bbox[3] - bbox[1]
        
        # Position text at bottom center with margin
        x = (width - text_width) // 2
        y = height - text_height - max(20, height // 20)  # 20px margin or 5% of height
        
        # Draw text with thick outline
        draw_text_with_outline(draw, (x, y), bottom_text, font, 
                             fill_color='white', outline_color='black', outline_width=6)
    
    return img_copy

@meme_bp.route('/generate-meme', methods=['POST'])
def generate_meme():
    try:
        if 'image' not in request.files:
            return jsonify({'success': False, 'error': 'No image file provided'}), 400
        
        image_file = request.files['image']
        top_text = request.form.get('top_text', '').strip()
        bottom_text = request.form.get('bottom_text', '').strip()
        
        if not top_text and not bottom_text:
            return jsonify({'success': False, 'error': 'At least one text field is required'}), 400
        
        # Open and process the image
        image = Image.open(image_file.stream)
        
        # Add meme text with improved visibility
        meme_image = add_meme_text(image, top_text, bottom_text)
        
        # Save the image
        filename = f"meme_{uuid.uuid4().hex}.png"
        filepath = os.path.join(current_app.config.get('UPLOAD_FOLDER', 'uploads'), filename)
        
        # Ensure upload directory exists
        os.makedirs(os.path.dirname(filepath), exist_ok=True)
        
        # Save as PNG to preserve quality
        meme_image.save(filepath, 'PNG', quality=95)
        
        # Convert to base64 for frontend display
        buffer = BytesIO()
        meme_image.save(buffer, format='PNG')
        img_str = base64.b64encode(buffer.getvalue()).decode()
        
        return jsonify({
            'success': True,
            'image': f'data:image/png;base64,{img_str}',
            'filename': filename
        })
        
    except Exception as e:
        current_app.logger.error(f"Error generating meme: {str(e)}")
        return jsonify({'success': False, 'error': str(e)}), 500

@meme_bp.route('/ai-meme', methods=['POST'])
def generate_ai_meme():
    try:
        data = request.get_json()
        prompt = data.get('prompt', '').strip()
        
        if not prompt:
            return jsonify({'success': False, 'error': 'Prompt is required'}), 400
        
        # Initialize OpenAI client
        client = openai.OpenAI()
        
        # Enhanced prompt for meme generation
        enhanced_prompt = f"Create a funny meme image: {prompt}. Make it humorous, internet meme style, high quality, clear and vibrant colors."
        
        # Generate image using DALL-E 3
        response = client.images.generate(
            model="dall-e-3",
            prompt=enhanced_prompt,
            size="1024x1024",
            quality="standard",
            n=1,
        )
        
        # Get the image URL
        image_url = response.data[0].url
        
        # Download and process the image
        import requests
        img_response = requests.get(image_url)
        image = Image.open(BytesIO(img_response.content))
        
        # Save the image
        filename = f"ai_meme_{uuid.uuid4().hex}.png"
        filepath = os.path.join(current_app.config.get('UPLOAD_FOLDER', 'uploads'), filename)
        
        # Ensure upload directory exists
        os.makedirs(os.path.dirname(filepath), exist_ok=True)
        
        # Save as PNG
        image.save(filepath, 'PNG', quality=95)
        
        # Convert to base64 for frontend display
        buffer = BytesIO()
        image.save(buffer, format='PNG')
        img_str = base64.b64encode(buffer.getvalue()).decode()
        
        return jsonify({
            'success': True,
            'image': f'data:image/png;base64,{img_str}',
            'filename': filename
        })
        
    except Exception as e:
        current_app.logger.error(f"Error generating AI meme: {str(e)}")
        return jsonify({'success': False, 'error': str(e)}), 500

@meme_bp.route('/meme-templates', methods=['GET'])
def get_meme_templates():
    """Get available meme templates"""
    templates = [
        {
            'id': 'drake',
            'name': 'Drake Pointing',
            'description': 'Classic Drake meme format'
        },
        {
            'id': 'distracted_boyfriend',
            'name': 'Distracted Boyfriend',
            'description': 'Popular relationship meme format'
        },
        {
            'id': 'woman_yelling_cat',
            'name': 'Woman Yelling at Cat',
            'description': 'Viral dinner table argument meme'
        },
        {
            'id': 'expanding_brain',
            'name': 'Expanding Brain',
            'description': 'Intelligence levels meme format'
        },
        {
            'id': 'change_my_mind',
            'name': 'Change My Mind',
            'description': 'Steven Crowder debate table meme'
        }
    ]
    
    return jsonify({
        'success': True,
        'templates': templates
    })
