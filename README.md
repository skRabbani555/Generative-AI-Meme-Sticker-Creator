# AI Meme & Sticker Creator

A complete web application that allows users to create hilarious memes and stunning stickers using AI-powered image generation, background removal, and text overlay capabilities.

## 🌟 Features

### 🖼️ Meme Creator
- **Image Upload**: Upload custom photos to add meme text
- **Text Overlay**: Add top and bottom text with professional meme styling
- **AI Meme Generation**: Generate unique memes from text descriptions using DALL-E 3
- **Instant Preview**: Real-time preview of generated memes
- **Download**: Save memes in PNG format

### ✂️ Sticker Creator
- **Background Removal**: Automatically remove backgrounds using AI
- **AI Sticker Generation**: Create stickers from text prompts with various styles
- **Multiple Styles**: Choose from cartoon, anime, realistic, minimalist, pixel art, and watercolor styles
- **Sticker Packs**: Create multiple stickers from batch uploads
- **Transparent Background**: Perfect for use as digital stickers

### 🎨 AI-Powered Features
- **DALL-E 3 Integration**: High-quality AI image generation
- **Smart Background Removal**: Using rembg and ControlNet models
- **Style Variations**: Multiple artistic styles for stickers
- **Prompt-Based Generation**: Natural language descriptions to images

## 🛠️ Tech Stack

### Frontend
- **React.js**: Modern, responsive user interface
- **TailwindCSS**: Utility-first CSS framework
- **shadcn/ui**: High-quality UI components
- **Lucide Icons**: Beautiful icon library
- **Vite**: Fast build tool and development server

### Backend
- **Flask**: Python web framework
- **OpenAI API**: DALL-E 3 for AI image generation
- **rembg**: AI-powered background removal
- **Pillow (PIL)**: Image processing and text overlay
- **Flask-CORS**: Cross-origin resource sharing

### AI Models
- **DALL-E 3**: Text-to-image generation
- **U²-Net**: Background removal model
- **ControlNet**: Image-to-image transformations

## 📁 Project Structure

```
ai-meme-creator/
├── backend/                 # Flask backend application
│   ├── src/
│   │   ├── routes/         # API endpoints
│   │   │   ├── meme.py     # Meme generation routes
│   │   │   ├── sticker.py  # Sticker creation routes
│   │   │   └── user.py     # User management routes
│   │   ├── models/         # Database models
│   │   ├── static/         # Frontend build files
│   │   ├── uploads/        # Generated images storage
│   │   └── main.py         # Flask application entry point
│   ├── venv/               # Python virtual environment
│   └── requirements.txt    # Python dependencies
├── frontend/               # React frontend application
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── assets/         # Static assets
│   │   ├── App.jsx         # Main application component
│   │   └── App.css         # Application styles
│   ├── dist/               # Production build
│   └── package.json        # Node.js dependencies
└── README.md               # Project documentation
```

## 🚀 Installation & Setup

### Prerequisites
- Python 3.11+
- Node.js 20+
- OpenAI API key

### Backend Setup

1. **Navigate to backend directory**:
   ```bash
   cd backend
   ```

2. **Activate virtual environment**:
   ```bash
   source venv/bin/activate
   ```

3. **Install dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

4. **Set environment variables**:
   ```bash
   export OPENAI_API_KEY="your-openai-api-key"
   export OPENAI_API_BASE="https://api.openai.com/v1"
   ```

5. **Start the Flask server**:
   ```bash
   python src/main.py
   ```

The backend will be available at `http://localhost:5000`

### Frontend Setup (Development)

1. **Navigate to frontend directory**:
   ```bash
   cd frontend
   ```

2. **Install dependencies**:
   ```bash
   pnpm install
   ```

3. **Start development server**:
   ```bash
   pnpm run dev --host
   ```

The frontend will be available at `http://localhost:5173`

### Production Deployment

For production, the frontend is already built and integrated into the Flask backend:

1. **Start only the Flask server**:
   ```bash
   cd backend
   source venv/bin/activate
   python src/main.py
   ```

2. **Access the application**:
   Open `http://localhost:5000` in your browser

## 📖 API Documentation

### Meme Endpoints

#### Generate Meme with Text Overlay
```http
POST /api/generate-meme
Content-Type: multipart/form-data

Parameters:
- image: Image file
- top_text: Top text for meme
- bottom_text: Bottom text for meme
```

#### Generate AI Meme
```http
POST /api/ai-meme
Content-Type: application/json

{
  "prompt": "Description of the meme you want to generate"
}
```

#### Get Meme Templates
```http
GET /api/meme-templates
```

### Sticker Endpoints

#### Create Sticker (Background Removal)
```http
POST /api/create-sticker
Content-Type: multipart/form-data

Parameters:
- image: Image file
- add_border: Boolean (optional)
- border_color: Color string (optional)
```

#### Generate AI Sticker
```http
POST /api/ai-sticker
Content-Type: application/json

{
  "prompt": "Description of the sticker",
  "style": "cartoon|anime|realistic|minimalist|pixel|watercolor"
}
```

#### Get Sticker Styles
```http
GET /api/sticker-styles
```

### Download Endpoints

#### Download Generated Content
```http
GET /api/download/{filename}
```

## 🎯 Usage Examples

### Creating a Meme
1. Upload an image using the file upload area
2. Enter top and bottom text in the input fields
3. Click "Generate Meme" to create your meme
4. Download the result using the download button

### Generating AI Memes
1. Enter a description in the AI prompt field
2. Click "Generate AI Meme"
3. Wait for the AI to generate your custom meme
4. Download the result

### Creating Stickers
1. Upload an image for background removal
2. Click "Create Sticker" to remove the background
3. Download your transparent sticker

### Generating AI Stickers
1. Enter a description of your desired sticker
2. Choose a style from the dropdown
3. Click "Generate AI Sticker"
4. Download your custom AI-generated sticker

## 🔧 Configuration

### Environment Variables
- `OPENAI_API_KEY`: Your OpenAI API key for DALL-E 3 access
- `OPENAI_API_BASE`: OpenAI API base URL (default: https://api.openai.com/v1)

### Customization
- **Styles**: Modify sticker styles in `backend/src/routes/sticker.py`
- **Meme Templates**: Update templates in `backend/src/routes/meme.py`
- **UI Theme**: Customize colors and styling in `frontend/src/App.css`

## 🚀 Deployment Options

### Local Development
- Use the development setup above for local testing and development

### Production Server
- Deploy the Flask backend to any Python-compatible hosting service
- The frontend is automatically served by Flask from the static directory

### Docker (Optional)
Create a Dockerfile for containerized deployment:

```dockerfile
FROM python:3.11-slim

WORKDIR /app
COPY backend/ .
RUN pip install -r requirements.txt

EXPOSE 5000
CMD ["python", "src/main.py"]
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is open source and available under the MIT License.

## 🆘 Support

For issues and questions:
1. Check the troubleshooting section below
2. Review the API documentation
3. Check the browser console for errors
4. Verify your OpenAI API key is valid

## 🔍 Troubleshooting

### Common Issues

**AI Generation Not Working**
- Verify your OpenAI API key is set correctly
- Check your OpenAI account has sufficient credits
- Ensure internet connectivity

**Background Removal Fails**
- Verify the rembg package is installed correctly
- Check that the uploaded image is a valid format
- Ensure sufficient system memory

**Frontend Not Loading**
- Verify the Flask server is running
- Check that the static files are built and copied
- Clear browser cache

**Upload Issues**
- Check file size limits
- Verify image format is supported (PNG, JPG, JPEG)
- Ensure proper file permissions

## 🎉 Features in Detail

### Advanced Text Styling
- Automatic text sizing based on image dimensions
- Bold, outlined text for maximum readability
- Support for multi-line text with proper spacing

### Smart Image Processing
- Automatic image optimization for web display
- Support for various input formats
- Intelligent background detection and removal

### Responsive Design
- Mobile-friendly interface
- Touch-optimized controls
- Adaptive layouts for all screen sizes

### Performance Optimizations
- Efficient image processing pipelines
- Optimized API responses
- Caching for improved speed

---

**Created with ❤️ using AI-powered development tools**

