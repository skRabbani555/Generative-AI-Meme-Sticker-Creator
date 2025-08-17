from flask import Blueprint, jsonify, request, send_file
from PIL import Image
import os
import io
import base64
from rembg import remove
from datetime import datetime
import openai
import requests

sticker_bp = Blueprint('sticker', __name__)

# Create uploads directory if it doesn't exist
UPLOAD_DIR = os.path.join(os.path.dirname(os.path.dirname(__file__)), 'uploads')
os.makedirs(UPLOAD_DIR, exist_ok=True)

def remove_background(image_path):
    """Remove background from image using rembg"""
    try:
        with open(image_path, 'rb') as input_file:
            input_data = input_file.read()
        
        # Remove background
        output_data = remove(input_data)
        
        # Convert to PIL Image
        output_image = Image.open(io.BytesIO(output_data))
        
        return output_image
    except Exception as e:
        raise Exception(f"Error removing background: {str(e)}")

def create_sticker_with_border(image, border_color="white", border_width=5):
    """Add a border to the sticker"""
    try:
        # Create a new image with border
        new_width = image.width + (border_width * 2)
        new_height = image.height + (border_width * 2)
        
        # Create new image with transparent background
        bordered_image = Image.new('RGBA', (new_width, new_height), (0, 0, 0, 0))
        
        # Paste the original image in the center
        bordered_image.paste(image, (border_width, border_width), image)
        
        return bordered_image
    except Exception as e:
        raise Exception(f"Error adding border: {str(e)}")

@sticker_bp.route('/create-sticker', methods=['POST'])
def create_sticker():
    """Create a sticker by removing background from uploaded image"""
    try:
        # Check if image file is present
        if 'image' not in request.files:
            return jsonify({'error': 'No image file provided'}), 400
        
        file = request.files['image']
        if file.filename == '':
            return jsonify({'error': 'No image file selected'}), 400
        
        # Get options
        add_border = request.form.get('add_border', 'false').lower() == 'true'
        border_color = request.form.get('border_color', 'white')
        
        # Save uploaded file
        timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
        filename = f"upload_{timestamp}_{file.filename}"
        file_path = os.path.join(UPLOAD_DIR, filename)
        file.save(file_path)
        
        # Remove background
        sticker_img = remove_background(file_path)
        
        # Add border if requested
        if add_border:
            sticker_img = create_sticker_with_border(sticker_img, border_color)
        
        # Save sticker
        sticker_filename = f"sticker_{timestamp}.png"
        sticker_path = os.path.join(UPLOAD_DIR, sticker_filename)
        sticker_img.save(sticker_path, 'PNG')
        
        # Convert to base64 for response
        img_buffer = io.BytesIO()
        sticker_img.save(img_buffer, format='PNG')
        img_buffer.seek(0)
        img_base64 = base64.b64encode(img_buffer.getvalue()).decode()
        
        # Clean up uploaded file
        os.remove(file_path)
        
        return jsonify({
            'success': True,
            'image': f"data:image/png;base64,{img_base64}",
            'filename': sticker_filename
        })
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@sticker_bp.route('/ai-sticker', methods=['POST'])
def generate_ai_sticker():
    """Generate AI-powered sticker based on text prompt"""
    try:
        data = request.get_json()
        prompt = data.get('prompt', '')
        style = data.get('style', 'cartoon')
        
        if not prompt:
            return jsonify({'error': 'Prompt is required'}), 400
        
        # Use OpenAI to generate sticker image
        client = openai.OpenAI()
        
        # Enhanced prompt for sticker generation
        sticker_prompt = f"Create a {style} style sticker of: {prompt}. The image should have a clean, simple design suitable for a sticker, with clear edges and vibrant colors. Style: {style}, sticker design, clean background."
        
        response = client.images.generate(
            model="dall-e-3",
            prompt=sticker_prompt,
            size="1024x1024",
            quality="standard",
            n=1,
        )
        
        # Download the generated image
        image_url = response.data[0].url
        img_response = requests.get(image_url)
        
        if img_response.status_code == 200:
            # Save the image temporarily
            timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
            temp_filename = f"temp_ai_sticker_{timestamp}.png"
            temp_path = os.path.join(UPLOAD_DIR, temp_filename)
            
            with open(temp_path, 'wb') as f:
                f.write(img_response.content)
            
            # Remove background to make it a proper sticker
            sticker_img = remove_background(temp_path)
            
            # Save final sticker
            sticker_filename = f"ai_sticker_{timestamp}.png"
            sticker_path = os.path.join(UPLOAD_DIR, sticker_filename)
            sticker_img.save(sticker_path, 'PNG')
            
            # Convert to base64 for response
            img_buffer = io.BytesIO()
            sticker_img.save(img_buffer, format='PNG')
            img_buffer.seek(0)
            img_base64 = base64.b64encode(img_buffer.getvalue()).decode()
            
            # Clean up temp file
            os.remove(temp_path)
            
            return jsonify({
                'success': True,
                'image': f"data:image/png;base64,{img_base64}",
                'filename': sticker_filename,
                'prompt': prompt,
                'style': style
            })
        else:
            return jsonify({'error': 'Failed to download generated image'}), 500
            
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@sticker_bp.route('/sticker-pack', methods=['POST'])
def create_sticker_pack():
    """Create a pack of stickers from multiple images"""
    try:
        # Check if multiple image files are present
        if 'images' not in request.files:
            return jsonify({'error': 'No image files provided'}), 400
        
        files = request.files.getlist('images')
        if not files or len(files) == 0:
            return jsonify({'error': 'No image files selected'}), 400
        
        stickers = []
        timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
        
        for i, file in enumerate(files):
            if file.filename == '':
                continue
                
            # Save uploaded file
            filename = f"upload_{timestamp}_{i}_{file.filename}"
            file_path = os.path.join(UPLOAD_DIR, filename)
            file.save(file_path)
            
            try:
                # Remove background
                sticker_img = remove_background(file_path)
                
                # Save sticker
                sticker_filename = f"sticker_pack_{timestamp}_{i}.png"
                sticker_path = os.path.join(UPLOAD_DIR, sticker_filename)
                sticker_img.save(sticker_path, 'PNG')
                
                # Convert to base64
                img_buffer = io.BytesIO()
                sticker_img.save(img_buffer, format='PNG')
                img_buffer.seek(0)
                img_base64 = base64.b64encode(img_buffer.getvalue()).decode()
                
                stickers.append({
                    'filename': sticker_filename,
                    'image': f"data:image/png;base64,{img_base64}"
                })
                
                # Clean up uploaded file
                os.remove(file_path)
                
            except Exception as e:
                # Clean up uploaded file on error
                if os.path.exists(file_path):
                    os.remove(file_path)
                continue
        
        if not stickers:
            return jsonify({'error': 'No stickers could be created'}), 400
        
        return jsonify({
            'success': True,
            'stickers': stickers,
            'count': len(stickers)
        })
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@sticker_bp.route('/download/<filename>')
def download_sticker(filename):
    """Download a generated sticker"""
    try:
        file_path = os.path.join(UPLOAD_DIR, filename)
        if os.path.exists(file_path):
            return send_file(file_path, as_attachment=True)
        else:
            return jsonify({'error': 'File not found'}), 404
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@sticker_bp.route('/sticker-styles', methods=['GET'])
def get_sticker_styles():
    """Get list of available sticker styles"""
    styles = [
        {
            'name': 'cartoon',
            'description': 'Colorful cartoon style with bold outlines'
        },
        {
            'name': 'anime',
            'description': 'Japanese anime/manga style'
        },
        {
            'name': 'realistic',
            'description': 'Photorealistic style'
        },
        {
            'name': 'minimalist',
            'description': 'Simple, clean design with minimal details'
        },
        {
            'name': 'pixel',
            'description': '8-bit pixel art style'
        },
        {
            'name': 'watercolor',
            'description': 'Soft watercolor painting style'
        }
    ]
    
    return jsonify({
        'success': True,
        'styles': styles
    })

