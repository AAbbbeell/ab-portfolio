import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { usePortfolioItems } from '@/hooks/usePortfolio';
import { useAuth } from '@/hooks/useAuth';
import { createPortfolioItem, updatePortfolioItem, deletePortfolioItem } from '@/services/portfolioService';
import { PortfolioItem, categories } from '@/data/portfolioData';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { ImageUpload, MultiImageUpload } from '@/components/ui/image-upload';
import { Plus, Edit2, Trash2, Loader2, Save, X, AlertCircle, LogOut } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useQueryClient } from '@tanstack/react-query';
import SEO from '@/components/SEO';

interface FormData {
  title: string;
  category: string;
  tags: string;
  image: string;
  images: string;
  description: string;
  fullDescription: string;
  client: string;
  year: string;
  duration: string;
  tools: string;
  liveUrl: string;
  caseStudyUrl: string;
  challenge: string;
  solution: string;
  results: string;
  testimonialText: string;
  testimonialAuthor: string;
  testimonialPosition: string;
}

const emptyForm: FormData = {
  title: '',
  category: 'Branding',
  tags: '',
  image: '',
  images: '',
  description: '',
  fullDescription: '',
  client: '',
  year: new Date().getFullYear().toString(),
  duration: '',
  tools: '',
  liveUrl: '',
  caseStudyUrl: '',
  challenge: '',
  solution: '',
  results: '',
  testimonialText: '',
  testimonialAuthor: '',
  testimonialPosition: '',
};

const Admin = () => {
  const navigate = useNavigate();
  const { data: portfolioItems, isLoading } = usePortfolioItems();
  const { user, signOut } = useAuth();
  const queryClient = useQueryClient();
  const { toast } = useToast();
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleLogout = async () => {
    try {
      await signOut();
      toast({
        title: 'Logged out',
        description: 'You have been logged out successfully',
      });
      navigate('/login');
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to logout',
        variant: 'destructive',
      });
    }
  };
  
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<PortfolioItem | null>(null);
  const [formData, setFormData] = useState<FormData>(emptyForm);
  const [isSaving, setIsSaving] = useState(false);

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleEdit = (item: PortfolioItem) => {
    setEditingItem(item);
    setFormData({
      title: item.title,
      category: item.category,
      tags: item.tags.join(', '),
      image: item.image,
      images: item.images.join(', '),
      description: item.description,
      fullDescription: item.fullDescription,
      client: item.client || '',
      year: item.year,
      duration: item.duration,
      tools: item.tools.join(', '),
      liveUrl: item.liveUrl || '',
      caseStudyUrl: item.caseStudyUrl || '',
      challenge: item.challenge || '',
      solution: item.solution || '',
      results: item.results?.join('\n') || '',
      testimonialText: item.testimonial?.text || '',
      testimonialAuthor: item.testimonial?.author || '',
      testimonialPosition: item.testimonial?.position || '',
    });
    setIsDialogOpen(true);
  };

  const handleAdd = () => {
    setEditingItem(null);
    setFormData(emptyForm);
    setIsDialogOpen(true);
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      const itemData = {
        title: formData.title,
        category: formData.category,
        tags: formData.tags.split(',').map(t => t.trim()).filter(Boolean),
        image: formData.image,
        images: formData.images.split(',').map(i => i.trim()).filter(Boolean),
        description: formData.description,
        full_description: formData.fullDescription,
        client: formData.client || null,
        year: formData.year,
        duration: formData.duration,
        tools: formData.tools.split(',').map(t => t.trim()).filter(Boolean),
        live_url: formData.liveUrl || null,
        case_study_url: formData.caseStudyUrl || null,
        challenge: formData.challenge || null,
        solution: formData.solution || null,
        results: formData.results.split('\n').map(r => r.trim()).filter(Boolean),
        testimonial_text: formData.testimonialText || null,
        testimonial_author: formData.testimonialAuthor || null,
        testimonial_position: formData.testimonialPosition || null,
        published: true,
        order_index: 0,
      };

      if (editingItem) {
        await updatePortfolioItem(editingItem.id, itemData);
        toast({
          title: 'Success',
          description: 'Portfolio item updated successfully',
        });
      } else {
        await createPortfolioItem(itemData);
        toast({
          title: 'Success',
          description: 'Portfolio item created successfully',
        });
      }

      queryClient.invalidateQueries({ queryKey: ['portfolio-items'] });
      setIsDialogOpen(false);
      setFormData(emptyForm);
      setEditingItem(null);
    } catch (error: unknown) {
      console.error('Save error:', error);
      
      let errorMessage = 'Failed to save item';
      const message = error instanceof Error ? error.message : '';
      
      // Check for common error types
      if (message) {
        errorMessage = message;
        
        // RLS policy violation
        if (message.includes('row-level security') || message.includes('policy')) {
          errorMessage = 'Permission denied. Please run the SQL script: supabase/migrations/enable_admin_access.sql';
        }
        // Network/connection error
        else if (message.includes('Failed to fetch') || message.includes('NetworkError')) {
          errorMessage = 'Connection error. Check your internet connection and Supabase URL in .env';
        }
        // Missing required fields
        else if (message.includes('null value') || message.includes('violates not-null')) {
          errorMessage = 'A required field is missing. Please check your form data.';
        }
      }
      
      toast({
        title: 'Error',
        description: errorMessage,
        variant: 'destructive',
      });
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure you want to delete this item?')) return;

    try {
      await deletePortfolioItem(id);
      toast({
        title: 'Success',
        description: 'Portfolio item deleted successfully',
      });
      queryClient.invalidateQueries({ queryKey: ['portfolio-items'] });
    } catch (error) {
      toast({
        title: 'Error',
        description: error instanceof Error ? error.message : 'Failed to delete item',
        variant: 'destructive',
      });
    }
  };

  return (
    <>
      <SEO
        title="Admin Panel | Emeku Abel Portfolio"
        description="Portfolio administration panel"
        noindex
      />
      
      <div className="min-h-screen bg-background">
        <Navigation />
      
      <main className="pt-32 pb-20">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
            <div>
              <h1 className="text-4xl font-bold mb-2">Portfolio Admin</h1>
              <p className="text-muted-foreground">Manage your portfolio items</p>
              {user && <p className="text-sm text-muted-foreground mt-2">Logged in as: <span className="font-medium text-foreground">{user.email}</span></p>}
            </div>
            
            <div className="flex gap-3 w-full md:w-auto">
              <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogTrigger asChild>
                  <Button onClick={handleAdd} size="lg">
                    <Plus className="mr-2 h-5 w-5" />
                    Add New Project
                  </Button>
                </DialogTrigger>
              
              <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>{editingItem ? 'Edit Project' : 'Add New Project'}</DialogTitle>
                  <DialogDescription>
                    Fill in the details for your portfolio project
                  </DialogDescription>
                </DialogHeader>

                <Tabs defaultValue="basic" className="w-full">
                  <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="basic">Basic Info</TabsTrigger>
                    <TabsTrigger value="details">Details</TabsTrigger>
                    <TabsTrigger value="case-study">Case Study</TabsTrigger>
                  </TabsList>

                  <TabsContent value="basic" className="space-y-4">
                    <div className="grid gap-4">
                      <div className="grid gap-2">
                        <Label htmlFor="title">Title</Label>
                        <Input
                          id="title"
                          value={formData.title}
                          onChange={(e) => handleInputChange('title', e.target.value)}
                          placeholder="Project title"
                        />
                      </div>

                      <div className="grid gap-2">
                        <Label htmlFor="category">Category</Label>
                        <Select value={formData.category} onValueChange={(value) => handleInputChange('category', value)}>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {categories.filter(c => c !== 'All').map(cat => (
                              <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="grid gap-2">
                        <Label htmlFor="description">Description</Label>
                        <Textarea
                          id="description"
                          value={formData.description}
                          onChange={(e) => handleInputChange('description', e.target.value)}
                          placeholder="Brief description"
                          rows={3}
                        />
                      </div>

                      <div className="grid gap-2">
                        <Label htmlFor="tags">Tags (comma-separated)</Label>
                        <Input
                          id="tags"
                          value={formData.tags}
                          onChange={(e) => handleInputChange('tags', e.target.value)}
                          placeholder="design, branding, modern"
                        />
                      </div>

                      <ImageUpload
                        value={formData.image}
                        onChange={(url) => handleInputChange('image', url)}
                        label="Main Image"
                        folder="projects"
                      />

                      <MultiImageUpload
                        value={formData.images}
                        onChange={(urls) => handleInputChange('images', urls)}
                        label="Gallery Images"
                        folder="projects"
                      />
                    </div>
                  </TabsContent>

                  <TabsContent value="details" className="space-y-4">
                    <div className="grid gap-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="grid gap-2">
                          <Label htmlFor="client">Client</Label>
                          <Input
                            id="client"
                            value={formData.client}
                            onChange={(e) => handleInputChange('client', e.target.value)}
                            placeholder="Client name"
                          />
                        </div>

                        <div className="grid gap-2">
                          <Label htmlFor="year">Year</Label>
                          <Input
                            id="year"
                            value={formData.year}
                            onChange={(e) => handleInputChange('year', e.target.value)}
                            placeholder="2024"
                          />
                        </div>
                      </div>

                      <div className="grid gap-2">
                        <Label htmlFor="duration">Duration</Label>
                        <Input
                          id="duration"
                          value={formData.duration}
                          onChange={(e) => handleInputChange('duration', e.target.value)}
                          placeholder="3 months"
                        />
                      </div>

                      <div className="grid gap-2">
                        <Label htmlFor="tools">Tools (comma-separated)</Label>
                        <Input
                          id="tools"
                          value={formData.tools}
                          onChange={(e) => handleInputChange('tools', e.target.value)}
                          placeholder="Figma, Photoshop, Illustrator"
                        />
                      </div>

                      <div className="grid gap-2">
                        <Label htmlFor="fullDescription">Full Description</Label>
                        <Textarea
                          id="fullDescription"
                          value={formData.fullDescription}
                          onChange={(e) => handleInputChange('fullDescription', e.target.value)}
                          placeholder="Detailed project description"
                          rows={4}
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="grid gap-2">
                          <Label htmlFor="liveUrl">Live URL</Label>
                          <Input
                            id="liveUrl"
                            value={formData.liveUrl}
                            onChange={(e) => handleInputChange('liveUrl', e.target.value)}
                            placeholder="https://example.com"
                          />
                        </div>

                        <div className="grid gap-2">
                          <Label htmlFor="caseStudyUrl">Case Study URL</Label>
                          <Input
                            id="caseStudyUrl"
                            value={formData.caseStudyUrl}
                            onChange={(e) => handleInputChange('caseStudyUrl', e.target.value)}
                            placeholder="https://behance.net/..."
                          />
                        </div>
                      </div>
                    </div>
                  </TabsContent>

                  <TabsContent value="case-study" className="space-y-4">
                    <div className="grid gap-4">
                      <div className="grid gap-2">
                        <Label htmlFor="challenge">Challenge</Label>
                        <Textarea
                          id="challenge"
                          value={formData.challenge}
                          onChange={(e) => handleInputChange('challenge', e.target.value)}
                          placeholder="What was the main challenge?"
                          rows={3}
                        />
                      </div>

                      <div className="grid gap-2">
                        <Label htmlFor="solution">Solution</Label>
                        <Textarea
                          id="solution"
                          value={formData.solution}
                          onChange={(e) => handleInputChange('solution', e.target.value)}
                          placeholder="How did you solve it?"
                          rows={3}
                        />
                      </div>

                      <div className="grid gap-2">
                        <Label htmlFor="results">Results (one per line)</Label>
                        <Textarea
                          id="results"
                          value={formData.results}
                          onChange={(e) => handleInputChange('results', e.target.value)}
                          placeholder="50% increase in conversions&#10;Improved user satisfaction by 40%&#10;Reduced bounce rate by 30%"
                          rows={4}
                        />
                      </div>

                      <div className="border-t pt-4 mt-4">
                        <h4 className="font-semibold mb-4">Client Testimonial (Optional)</h4>
                        
                        <div className="grid gap-4">
                          <div className="grid gap-2">
                            <Label htmlFor="testimonialText">Testimonial Text</Label>
                            <Textarea
                              id="testimonialText"
                              value={formData.testimonialText}
                              onChange={(e) => handleInputChange('testimonialText', e.target.value)}
                              placeholder="What did the client say about the project?"
                              rows={3}
                            />
                          </div>

                          <div className="grid grid-cols-2 gap-4">
                            <div className="grid gap-2">
                              <Label htmlFor="testimonialAuthor">Author Name</Label>
                              <Input
                                id="testimonialAuthor"
                                value={formData.testimonialAuthor}
                                onChange={(e) => handleInputChange('testimonialAuthor', e.target.value)}
                                placeholder="John Doe"
                              />
                            </div>

                            <div className="grid gap-2">
                              <Label htmlFor="testimonialPosition">Position</Label>
                              <Input
                                id="testimonialPosition"
                                value={formData.testimonialPosition}
                                onChange={(e) => handleInputChange('testimonialPosition', e.target.value)}
                                placeholder="CEO, Company Name"
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </TabsContent>
                </Tabs>

                <DialogFooter>
                  <Button variant="outline" onClick={() => setIsDialogOpen(false)} disabled={isSaving}>
                    <X className="mr-2 h-4 w-4" />
                    Cancel
                  </Button>
                  <Button onClick={handleSave} disabled={isSaving}>
                    {isSaving ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Saving...
                      </>
                    ) : (
                      <>
                        <Save className="mr-2 h-4 w-4" />
                        {editingItem ? 'Update' : 'Create'}
                      </>
                    )}
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
            
            <Button
              onClick={handleLogout}
              variant="outline"
              size="lg"
              className="gap-2"
            >
              <LogOut className="h-5 w-5" />
              Logout
            </Button>
            </div>
          </div>

          {isLoading ? (
            <div className="flex justify-center py-12">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          ) : portfolioItems && portfolioItems.length > 0 ? (
            <div className="grid gap-4">
              {portfolioItems.map((item) => (
                <Card key={item.id}>
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <CardTitle>{item.title}</CardTitle>
                        <CardDescription>
                          {item.category} • {item.year} • {item.duration}
                        </CardDescription>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm" onClick={() => handleEdit(item)}>
                          <Edit2 className="h-4 w-4" />
                        </Button>
                        <Button variant="destructive" size="sm" onClick={() => handleDelete(item.id)}>
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-2">{item.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {item.tags.map(tag => (
                        <span key={tag} className="px-2 py-1 bg-secondary text-xs rounded">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <Card>
              <CardContent className="py-12 text-center">
                <p className="text-muted-foreground mb-4">No portfolio items yet</p>
                <Button onClick={handleAdd}>
                  <Plus className="mr-2 h-4 w-4" />
                  Add Your First Project
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </main>

      <Footer />
    </div>
    </>
  );
};

export default Admin;
